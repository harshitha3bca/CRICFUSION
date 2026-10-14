const mongoose = require("mongoose");
const crypto = require("crypto");
const QRCode = require("qrcode");
const Razorpay = require("razorpay");
const nodemailer = require("nodemailer");

require("dotenv").config();

const Booking = require("../models/Booking");
const Match = require("../models/Match");
const Seat = require("../models/Seat");
const Parking = require("../models/Parking");
const User = require("../models/User");

// =====================================================
// EMAIL TRANSPORTER
// =====================================================

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// =====================================================
// RAZORPAY
// =====================================================

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// =====================================================
// BOOKING REFERENCE
// =====================================================

const generateBookingReference = () => {
  return (
    "CF-" +
    crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase()
  );
};

// =====================================================
// MATCH POPULATION
// =====================================================

const matchPopulate = {
  path: "match",
  populate: [
    {
      path: "teamA",
      select: "name shortName logo image",
    },
    {
      path: "teamB",
      select: "name shortName logo image",
    },
    {
      path: "stadium",
      select: "name address",
    },
    {
      path: "tournament",
      select: "name",
    },
  ],
};

// =====================================================
// CREATE BOOKING
// =====================================================

const createBooking = async (req, res) => {
  try {
    const {
      matchId,
      seatIds,
      parkingId,
      discountAmount,
      offerCode,
    } = req.body;

    if (
      !matchId ||
      !Array.isArray(seatIds) ||
      seatIds.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Match and seats are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(matchId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid match ID",
      });
    }

    const match = await Match.findById(matchId)
      .populate("teamA")
      .populate("teamB")
      .populate("stadium")
      .populate("tournament");

    if (!match) {
      return res.status(404).json({
        success: false,
        message: "Match not found",
      });
    }

    const seats = await Seat.find({
      _id: {
        $in: seatIds,
      },
      match: matchId,
    });

    if (seats.length !== seatIds.length) {
      return res.status(400).json({
        success: false,
        message: "One or more selected seats are invalid",
      });
    }

    const now = new Date();

    for (const seat of seats) {
      if (seat.status !== "locked") {
        return res.status(409).json({
          success: false,
          message: "One or more seats are not locked",
        });
      }

      if (
        String(seat.lockedBy) !==
        String(req.user._id)
      ) {
        return res.status(409).json({
          success: false,
          message:
            "One or more seats are not locked by you or their lock has expired",
        });
      }

      if (
        !seat.lockedUntil ||
        new Date(seat.lockedUntil) <= now
      ) {
        return res.status(409).json({
          success: false,
          message:
            "One or more seats are not locked by you or their lock has expired",
        });
      }
    }

    // =================================================
    // TICKET AMOUNT
    // =================================================

    const ticketAmount = seats.reduce(
      (total, seat) =>
        total + Number(seat.price || 0),
      0
    );

    // =================================================
    // PARKING
    // =================================================

    let parking = null;
    let parkingAmount = 0;

    if (parkingId) {
      parking = await Parking.findById(parkingId);

      if (!parking) {
        return res.status(404).json({
          success: false,
          message: "Parking slot not found",
        });
      }

      if (parking.status !== "reserved") {
        return res.status(409).json({
          success: false,
          message: "Parking slot is not reserved",
        });
      }

      if (
        String(parking.bookedBy) !==
        String(req.user._id)
      ) {
        return res.status(409).json({
          success: false,
          message:
            "Parking slot is not reserved by you",
        });
      }

      if (
        parking.bookedForMatch &&
        String(parking.bookedForMatch) !==
          String(matchId)
      ) {
        return res.status(409).json({
          success: false,
          message:
            "Parking slot does not belong to this match",
        });
      }

      parkingAmount = Number(
        parking.price || 0
      );
    }

    // =================================================
    // OFFER / DISCOUNT
    // =================================================

    const baseAmount =
      ticketAmount + parkingAmount;

    let requestedDiscount =
      Number(discountAmount || 0);

    if (
      !Number.isFinite(requestedDiscount) ||
      requestedDiscount < 0
    ) {
      requestedDiscount = 0;
    }

    const finalDiscount = Math.min(
      requestedDiscount,
      baseAmount
    );

    // =================================================
    // GST CALCULATION
    // =================================================

    const tournamentName = String(
      match.tournament?.name || ""
    ).toUpperCase();

    let gstRate;

    if (
      tournamentName.includes("IPL") ||
      tournamentName.includes("INDIAN PREMIER LEAGUE")
    ) {
      gstRate = 40;
    } else if (
      tournamentName.includes("WPL") ||
      tournamentName.includes("WOMEN'S PREMIER LEAGUE") ||
      tournamentName.includes("WOMENS PREMIER LEAGUE") ||
      tournamentName.includes("WOMEN’S PREMIER LEAGUE")
    ) {
      gstRate = 18;
    } else {
      return res.status(400).json({
        success: false,
        message:
          "GST rate is not configured for this tournament",
      });
    }

    const normalizedOfferCode =
      typeof offerCode === "string"
        ? offerCode.trim().toUpperCase()
        : "";

    const ticketDiscount =
      normalizedOfferCode === "PARKING50"
        ? 0
        : Math.min(
            finalDiscount,
            ticketAmount
          );

    const taxableAmount = Number(
      Math.max(
        0,
        ticketAmount - ticketDiscount
      ).toFixed(2)
    );

    const gstAmount = Number(
      (
        taxableAmount *
        gstRate /
        100
      ).toFixed(2)
    );

    const totalAmount = Number(
      Math.max(
        0,
        baseAmount -
          finalDiscount +
          gstAmount
      ).toFixed(2)
    );

    // =================================================
    // BOOKING
    // =================================================

    const booking = await Booking.create({
      bookingReference:
        generateBookingReference(),

      user: req.user._id,

      match: matchId,

      seats: seatIds,

      parkingSlot:
        parkingId || null,

      ticketAmount,

      parkingAmount,

      // GST details
      gstRate,

      taxableAmount,

      gstAmount,

      totalAmount,

      discountAmount:
        finalDiscount,

      offerCode:
        typeof offerCode === "string"
          ? offerCode.trim()
          : "",

      status: "pending",

      qrCode: "",

      razorpayOrderId: "",

      razorpayPaymentId: "",

      razorpaySignature: "",
    });

    const populatedBooking =
      await Booking.findById(
        booking._id
      )
        .populate(matchPopulate)
        .populate("seats")
        .populate("parkingSlot");

    return res.status(201).json({
      success: true,
      message:
        "Booking created successfully",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error(
      "Create booking error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Unable to create booking",
      error: error.message,
    });
  }
};

// =====================================================
// CREATE RAZORPAY ORDER
// =====================================================

const createRazorpayOrder = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const booking =
      await Booking.findById(id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      String(booking.user) !==
      String(req.user._id)
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not allowed to create payment for this booking",
      });
    }

    if (
      booking.status === "cancelled"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Cancelled booking cannot be paid",
      });
    }

    if (
      booking.status === "confirmed"
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Booking is already confirmed",
      });
    }

    const amountInPaise =
      Math.round(
        Number(
          booking.totalAmount || 0
        ) * 100
      );

    if (
      !Number.isFinite(amountInPaise) ||
      amountInPaise < 100
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Payment amount must be at least ₹1",
      });
    }

    if (
      !process.env.RAZORPAY_KEY_ID ||
      !process.env.RAZORPAY_KEY_SECRET
    ) {
      return res.status(500).json({
        success: false,
        message:
          "Razorpay credentials are not configured",
      });
    }

    const order =
      await razorpay.orders.create({
        amount: amountInPaise,
        currency: "INR",
        receipt:
          booking.bookingReference,
        notes: {
          bookingId:
            String(booking._id),
          bookingReference:
            booking.bookingReference,
        },
      });

    booking.razorpayOrderId =
      order.id;

    await booking.save();

    return res.status(200).json({
      success: true,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key_id:
        process.env.RAZORPAY_KEY_ID,
      booking_id:
        booking._id,
      booking_reference:
        booking.bookingReference,
    });
  } catch (error) {
    console.error(
      "Create Razorpay order error:",
      error
    );

    if (
      error &&
      Number(error.statusCode) === 401
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Razorpay authentication failed. Check your Test Mode API credentials.",
      });
    }

    return res.status(500).json({
      success: false,
      message:
        "Unable to create Razorpay order",
      error:
        error?.error?.description ||
        error.message,
    });
  }
};

// =====================================================
// VERIFY RAZORPAY PAYMENT
// =====================================================

const verifyRazorpayPayment =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      const {
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
      } = req.body;

      if (
        !razorpay_payment_id ||
        !razorpay_order_id ||
        !razorpay_signature
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Payment verification details are required",
        });
      }

      const booking =
        await Booking.findById(id);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      if (
        String(booking.user) !==
        String(req.user._id)
      ) {
        return res.status(403).json({
          success: false,
          message:
            "You are not allowed to verify this payment",
        });
      }

      if (
        booking.status ===
        "cancelled"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Cancelled booking cannot be paid",
        });
      }

      if (
        booking.status ===
        "confirmed"
      ) {
        const alreadyConfirmed =
          await Booking.findById(
            booking._id
          )
            .populate(
              matchPopulate
            )
            .populate("seats")
            .populate(
              "parkingSlot"
            );

        return res.status(200).json({
          success: true,
          message:
            "Payment already verified and booking confirmed",
          booking:
            alreadyConfirmed,
        });
      }

      if (
        !booking.razorpayOrderId ||
        booking.razorpayOrderId !==
          razorpay_order_id
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid Razorpay order ID",
        });
      }

      if (
        !process.env
          .RAZORPAY_KEY_SECRET
      ) {
        return res.status(500).json({
          success: false,
          message:
            "Razorpay secret is not configured",
        });
      }

      const generatedSignature =
        crypto
          .createHmac(
            "sha256",
            process.env
              .RAZORPAY_KEY_SECRET
          )
          .update(
            `${razorpay_order_id}|${razorpay_payment_id}`
          )
          .digest("hex");

      const generatedBuffer =
        Buffer.from(
          generatedSignature,
          "utf8"
        );

      const receivedBuffer =
        Buffer.from(
          razorpay_signature,
          "utf8"
        );

      if (
        generatedBuffer.length !==
        receivedBuffer.length
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid Razorpay payment signature",
        });
      }

      const signatureValid =
        crypto.timingSafeEqual(
          generatedBuffer,
          receivedBuffer
        );

      if (!signatureValid) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid Razorpay payment signature",
        });
      }

      booking.razorpayPaymentId =
        razorpay_payment_id;

      booking.razorpaySignature =
        razorpay_signature;

      await booking.save();

      return confirmBooking(
        req,
        res
      );
    } catch (error) {
      console.error(
        "Verify Razorpay payment error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to verify Razorpay payment",
        error: error.message,
      });
    }
  };

// =====================================================
// CONFIRM BOOKING
// =====================================================

const confirmBooking =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      const booking =
        await Booking.findById(id);

      if (!booking) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Booking not found",
          });
      }

      if (
        String(
          booking.user
        ) !==
        String(
          req.user._id
        )
      ) {
        return res
          .status(403)
          .json({
            success: false,
            message:
              "You are not allowed to confirm this booking",
          });
      }

      if (
        booking.status ===
        "confirmed"
      ) {
        const alreadyConfirmed =
          await Booking.findById(
            booking._id
          )
            .populate(
              matchPopulate
            )
            .populate("seats")
            .populate(
              "parkingSlot"
            );

        return res
          .status(200)
          .json({
            success: true,
            message:
              "Booking already confirmed",
            booking:
              alreadyConfirmed,
          });
      }

      if (
        booking.status ===
        "cancelled"
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Cancelled booking cannot be confirmed",
          });
      }

      if (
        !booking.razorpayPaymentId ||
        !booking.razorpayOrderId ||
        !booking.razorpaySignature
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Payment verification is required before confirming the booking",
          });
      }

      const now =
        new Date();

      const seats =
        await Seat.find({
          _id: {
            $in:
              booking.seats,
          },
        });

      if (
        seats.length !==
        booking.seats.length
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "One or more seats could not be found",
          });
      }

      for (
        const seat of seats
      ) {
        if (
          seat.status !==
          "locked"
        ) {
          return res
            .status(409)
            .json({
              success: false,
              message:
                "One or more seats are no longer locked",
            });
        }

        if (
          String(
            seat.lockedBy
          ) !==
          String(
            req.user._id
          )
        ) {
          return res
            .status(409)
            .json({
              success: false,
              message:
                "One or more seats are not locked by you or their lock has expired",
            });
        }

        if (
          !seat.lockedUntil ||
          new Date(
            seat.lockedUntil
          ) <= now
        ) {
          return res
            .status(409)
            .json({
              success: false,
              message:
                "One or more seats are not locked by you or their lock has expired",
            });
        }
      }

      booking.status =
        "confirmed";

      await booking.save();

      const seatUpdate =
        await Seat.updateMany(
          {
            _id: {
              $in:
                booking.seats,
            },
            status:
              "locked",
            lockedBy:
              req.user._id,
          },
          {
            $set: {
              status:
                "booked",
              lockedBy:
                null,
              lockedUntil:
                null,
            },
          }
        );

      if (
        seatUpdate.modifiedCount !==
        booking.seats.length
      ) {
        return res
          .status(409)
          .json({
            success: false,
            message:
              "Unable to confirm all selected seats",
          });
      }

      if (
        booking.parkingSlot
      ) {
        const parking =
          await Parking.findById(
            booking.parkingSlot
          );

        if (
          parking
        ) {
          parking.status =
            "occupied";

          await parking.save();
        }
      }

      let confirmedBooking =
        await Booking.findById(
          booking._id
        )
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          );

      const frontendUrl =
        process.env.FRONTEND_URL ||
        `${req.protocol}://${req.get(
          "host"
        ).replace(
          ":5000",
          ":5173"
        )}`;

      const ticketUrl =
        `${frontendUrl}/ticket/${encodeURIComponent(
          confirmedBooking.bookingReference
        )}`;

      const qrCode =
        await QRCode.toDataURL(
          ticketUrl,
          {
            width:
              500,
            margin:
              2,
            errorCorrectionLevel:
              "H",
          }
        );

      booking.qrCode =
        qrCode;

      await booking.save();

      confirmedBooking =
        await Booking.findById(
          booking._id
        )
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          );

      return res
        .status(200)
        .json({
          success: true,
          message:
            "Booking confirmed successfully",
          booking:
            confirmedBooking,
        });
    } catch (error) {
      console.error(
        "Confirm booking error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to confirm booking",
          error:
            error.message,
        });
    }
  };

// =====================================================
// MY BOOKINGS
// =====================================================

const getMyBookings =
  async (req, res) => {
    try {
      const bookings =
        await Booking.find({
          user:
            req.user._id,
        })
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          )
          .sort({
            createdAt:
              -1,
          });

      return res
        .status(200)
        .json({
          success: true,
          bookings,
        });
    } catch (error) {
      console.error(
        "Get my bookings error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to fetch bookings",
          error:
            error.message,
        });
    }
  };

// =====================================================
// GET BOOKING BY ID
// =====================================================

const getBookingById =
  async (req, res) => {
    try {
      const booking =
        await Booking.findById(
          req.params.id
        )
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          );

      if (!booking) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Booking not found",
          });
      }

      if (
        String(
          booking.user
        ) !==
        String(
          req.user._id
        )
      ) {
        return res
          .status(403)
          .json({
            success: false,
            message:
              "You are not allowed to view this booking",
          });
      }

      return res
        .status(200)
        .json({
          success: true,
          booking,
        });
    } catch (error) {
      console.error(
        "Get booking error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to fetch booking",
          error:
            error.message,
        });
    }
  };

// =====================================================
// CANCEL BOOKING
// =====================================================

const cancelBooking =
  async (req, res) => {
    try {
      const booking =
        await Booking.findById(
          req.params.id
        );

      if (!booking) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Booking not found",
          });
      }

      if (
        String(
          booking.user
        ) !==
        String(
          req.user._id
        )
      ) {
        return res
          .status(403)
          .json({
            success: false,
            message:
              "You are not allowed to cancel this booking",
          });
      }

      if (
        booking.status ===
        "cancelled"
      ) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Booking is already cancelled",
          });
      }

      if (
        booking.status ===
          "confirmed" ||
        booking.status ===
          "pending"
      ) {
        await Seat.updateMany(
          {
            _id: {
              $in:
                booking.seats,
            },
          },
          {
            $set: {
              status:
                "available",
              lockedBy:
                null,
              lockedUntil:
                null,
            },
          }
        );

        if (
          booking.parkingSlot
        ) {
          await Parking.findByIdAndUpdate(
            booking.parkingSlot,
            {
              $set: {
                status:
                  "available",
                bookedBy:
                  null,
                bookedForMatch:
                  null,
              },
            }
          );
        }
      }

      booking.status =
        "cancelled";

      await booking.save();

      return res
        .status(200)
        .json({
          success: true,
          message:
            "Booking cancelled successfully",
          booking,
        });
    } catch (error) {
      console.error(
        "Cancel booking error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to cancel booking",
          error:
            error.message,
        });
    }
  };

// =====================================================
// ADMIN - ALL BOOKINGS
// =====================================================

const getAllBookings =
  async (req, res) => {
    try {
      const bookings =
        await Booking.find({})
          .populate({
            path: "user",
            select:
              "name email",
          })
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          )
          .sort({
            createdAt:
              -1,
          });

      return res
        .status(200)
        .json({
          success: true,
          bookings,
        });
    } catch (error) {
      console.error(
        "Get all bookings error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to fetch all bookings",
          error:
            error.message,
        });
    }
  };

// =====================================================
// PUBLIC QR TICKET
// =====================================================

const getPublicTicketByReference =
  async (req, res) => {
    try {
      const {
        bookingReference,
      } = req.params;

      const booking =
        await Booking.findOne({
          bookingReference:
            bookingReference,
          status:
            "confirmed",
        })
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          );

      if (!booking) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Confirmed ticket not found",
          });
      }

      return res
        .status(200)
        .json({
          success: true,
          booking,
        });
    } catch (error) {
      console.error(
        "Public ticket error:",
        error
      );

      return res
        .status(500)
        .json({
          success: false,
          message:
            "Unable to load ticket",
          error:
            error.message,
        });
    }
  };

// =====================================================
// SEND TICKET TO REGISTERED EMAIL
// =====================================================

const sendTicketEmail =
  async (req, res) => {
    try {
      const { id } =
        req.params;

      // =================================================
      // FIND BOOKING
      // =================================================

      const booking =
        await Booking.findById(id)
          .populate(
            matchPopulate
          )
          .populate(
            "seats"
          )
          .populate(
            "parkingSlot"
          );

      if (!booking) {
        return res.status(404).json({
          success: false,
          message:
            "Booking not found",
        });
      }

      // =================================================
      // CHECK BOOKING OWNER
      // =================================================

      if (
        String(booking.user) !==
        String(req.user._id)
      ) {
        return res.status(403).json({
          success: false,
          message:
            "You are not allowed to send this ticket",
        });
      }

      // =================================================
      // CHECK CONFIRMED BOOKING
      // =================================================

      if (
        booking.status !==
        "confirmed"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Only confirmed tickets can be sent by email",
        });
      }

      // =================================================
      // GET REGISTERED USER EMAIL
      // =================================================

      const user =
        await User.findById(
          req.user._id
        ).select(
          "name email"
        );

      if (!user) {
        return res.status(404).json({
          success: false,
          message:
            "User account not found",
        });
      }

      if (!user.email) {
        return res.status(400).json({
          success: false,
          message:
            "Registered email address not found",
        });
      }

      // =================================================
      // MATCH DETAILS
      // =================================================

      const match =
        booking.match || {};

      const teamA =
        match.teamA?.name ||
        match.teamA?.shortName ||
        "Team A";

      const teamB =
        match.teamB?.name ||
        match.teamB?.shortName ||
        "Team B";

      const tournament =
        match.tournament?.name ||
        "CricFusion Match";

      const stadium =
        match.stadium?.name ||
        "Stadium";

      const matchDate =
        match.date ||
        match.matchDate ||
        match.startDate ||
        "";

      const matchTime =
        match.startTime ||
        match.time ||
        match.matchTime ||
        "";

      // =================================================
      // SEATS
      // =================================================

      const seatList =
        Array.isArray(
          booking.seats
        )
          ? booking.seats
              .map(
                (seat) =>
                  seat?.seatNumber ||
                  seat?.number ||
                  seat?.name ||
                  seat?._id ||
                  ""
              )
              .filter(Boolean)
              .join(", ")
          : "N/A";

      // =================================================
      // PARKING
      // =================================================

      const parkingSlot =
        booking.parkingSlot
          ?.slotNumber ||
        booking.parkingSlot
          ?.slot ||
        "Not Selected";

      // =================================================
      // QR CHECK
      // =================================================

      if (!booking.qrCode) {
        return res.status(400).json({
          success: false,
          message:
            "Ticket QR code is not available",
        });
      }

      // =================================================
      // QR DATA
      // =================================================

      const qrMatch =
        booking.qrCode.match(
          /^data:(.+?);base64,(.+)$/
        );

      if (!qrMatch) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid ticket QR code",
        });
      }

      const qrContentType =
        qrMatch[1];

      const qrBase64 =
        qrMatch[2];

      const qrBuffer =
        Buffer.from(
          qrBase64,
          "base64"
        );

      // =================================================
      // SEND EMAIL
      // =================================================

      await transporter.sendMail({
        from:
          `"CricFusion" <${process.env.EMAIL_USER}>`,

        to: user.email,

        subject:
          `CricFusion Ticket - ${booking.bookingReference}`,

        text:
          `CricFusion Match Ticket\n\n` +
          `Hello ${user.name || "User"},\n\n` +
          `Your CricFusion ticket is confirmed.\n\n` +
          `Match: ${teamA} vs ${teamB}\n` +
          `Tournament: ${tournament}\n` +
          `Venue: ${stadium}\n` +
          `Date: ${matchDate || "N/A"}\n` +
          `Time: ${matchTime || "N/A"}\n` +
          `Seats: ${seatList}\n` +
          `Parking: ${parkingSlot}\n` +
          `Booking ID: ${booking.bookingReference}\n` +
          `Total Paid: ₹${Number(
            booking.totalAmount || 0
          ).toLocaleString("en-IN")}\n\n` +
          `Please show the QR code at the stadium entrance.\n\n` +
          `CricFusion - IPL & WPL Ticket Booking`,

        html: `
          <div style="
            font-family: Arial, sans-serif;
            background: #f4f1ff;
            padding: 30px 15px;
          ">

            <div style="
              max-width: 650px;
              margin: 0 auto;
              background: #ffffff;
              border-radius: 16px;
              overflow: hidden;
              box-shadow: 0 8px 30px rgba(0,0,0,0.10);
            ">

              <div style="
                background: #0b1020;
                padding: 25px;
                text-align: center;
              ">

                <h1 style="
                  margin: 0;
                  color: #ffffff;
                  font-size: 26px;
                ">
                  CRICFUSION
                </h1>

                <p style="
                  margin: 8px 0 0;
                  color: #c7ccd6;
                  font-size: 13px;
                ">
                  IPL & WPL Online Ticket Booking
                </p>

              </div>

              <div style="
                padding: 30px;
              ">

                <div style="
                  text-align: center;
                  margin-bottom: 25px;
                ">

                  <div style="
                    display: inline-block;
                    padding: 7px 16px;
                    border-radius: 20px;
                    background: #e9ddff;
                    color: #6d28d9;
                    font-size: 12px;
                    font-weight: bold;
                  ">
                    ✓ BOOKING CONFIRMED
                  </div>

                  <h2 style="
                    color: #171729;
                    margin: 18px 0 5px;
                  ">
                    ${teamA} vs ${teamB}
                  </h2>

                  <p style="
                    color: #777;
                    margin: 0;
                  ">
                    ${tournament}
                  </p>

                </div>

                <div style="
                  background: #f8f7fc;
                  border-radius: 12px;
                  padding: 20px;
                ">

                  <p style="
                    margin: 0 0 12px;
                    color: #333;
                  ">
                    <strong>Venue:</strong>
                    ${stadium}
                  </p>

                  <p style="
                    margin: 0 0 12px;
                    color: #333;
                  ">
                    <strong>Date:</strong>
                    ${matchDate || "N/A"}
                  </p>

                  <p style="
                    margin: 0 0 12px;
                    color: #333;
                  ">
                    <strong>Time:</strong>
                    ${matchTime || "N/A"}
                  </p>

                  <p style="
                    margin: 0 0 12px;
                    color: #333;
                  ">
                    <strong>Seats:</strong>
                    ${seatList}
                  </p>

                  <p style="
                    margin: 0 0 12px;
                    color: #333;
                  ">
                    <strong>Parking:</strong>
                    ${parkingSlot}
                  </p>

                  <p style="
                    margin: 0 0 12px;
                    color: #333;
                  ">
                    <strong>Booking ID:</strong>
                    ${booking.bookingReference}
                  </p>

                  <p style="
                    margin: 0;
                    color: #333;
                  ">
                    <strong>Total Paid:</strong>
                    ₹${Number(
                      booking.totalAmount || 0
                    ).toLocaleString("en-IN")}
                  </p>

                </div>

                <div style="
                  text-align: center;
                  margin-top: 30px;
                ">

                  <p style="
                    color: #555;
                    font-size: 14px;
                    margin-bottom: 15px;
                  ">
                    Scan this QR code for stadium entry
                  </p>

                  <div style="
                    display: inline-block;
                    background: #ffffff;
                    padding: 14px;
                    border: 1px solid #dddddd;
                    border-radius: 12px;
                  ">

                    <img
                      src="cid:cricfusion-ticket-qr"
                      alt="CricFusion Ticket QR Code"
                      width="220"
                      height="220"
                      style="
                        display: block;
                        width: 220px;
                        height: 220px;
                      "
                    />

                  </div>

                </div>

                <div style="
                  text-align: center;
                  margin-top: 25px;
                ">

                  <p style="
                    color: #777;
                    font-size: 12px;
                    line-height: 1.6;
                  ">
                    Please keep this email and show the QR
                    code at the stadium entrance.
                  </p>

                </div>

              </div>

              <div style="
                background: #0b1020;
                padding: 18px;
                text-align: center;
              ">

                <p style="
                  margin: 0;
                  color: #c7ccd6;
                  font-size: 12px;
                ">
                  CricFusion • Official Match Ticket
                </p>

              </div>

            </div>

          </div>
        `,

        attachments: [
          {
            filename:
              `CricFusion-${booking.bookingReference}-QR.png`,

            content:
              qrBuffer,

            contentType:
              qrContentType,

            cid:
              "cricfusion-ticket-qr",
          },
        ],
      });

      return res.status(200).json({
        success: true,
        message:
          `Ticket sent successfully to ${user.email}`,
        email: user.email,
      });

    } catch (error) {
      console.error(
        "Send ticket email error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Unable to send ticket to email",
        error: error.message,
      });
    }
  };

// =====================================================
// EXPORTS
// =====================================================

module.exports = {
  createBooking,
  createRazorpayOrder,
  verifyRazorpayPayment,
  confirmBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  getAllBookings,
  getPublicTicketByReference,
  sendTicketEmail,
};