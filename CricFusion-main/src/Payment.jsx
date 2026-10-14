import React, {
  useMemo,
  useState,
} from "react";

import "./Payment.css";

const API_URL = "http://localhost:5000/api";

function Payment({
  bookingData,
  selectedMatch,
  onBack,
  onSuccess,
}) {
  // =====================================================
  // BOOKING DATA
  // =====================================================

  const match =
    bookingData?.match ||
    selectedMatch ||
    null;

  const matchId =
    bookingData?.matchId ||
    match?._id ||
    match?.id ||
    match?.matchId ||
    null;
    console.log("Selected match:", match);
console.log("Tournament:", match?.tournament);
console.log("Tournament details:", JSON.stringify(match?.tournament, null, 2));

  const seats = Array.isArray(
    bookingData?.seats
  )
    ? bookingData.seats
    : [];

  const stadium =
    bookingData?.stadium ||
    null;

  const stadiumName =
    bookingData?.stadiumName ||
    (typeof stadium === "string"
      ? stadium
      : stadium?.name) ||
    match?.stadium?.name ||
    "Stadium";

  // =====================================================
  // PARKING FIX
  // =====================================================

  const parkingData =
    bookingData?.parking ||
    bookingData?.parkingSlot ||
    bookingData?.selectedParking ||
    bookingData?.parkingData ||
    null;

  const parking =
    parkingData?.slot &&
    typeof parkingData.slot === "object"
      ? parkingData.slot
      : parkingData;
      

  // =====================================================
  // PAYMENT STATE
  // =====================================================

  const [processing, setProcessing] =
    useState(false);

  const [error, setError] =
    useState("");

  // =====================================================
  // TERMS STATE
  // =====================================================

  const [showTerms, setShowTerms] =
    useState(false);

  const [agreeTerms, setAgreeTerms] =
    useState(false);

  // =====================================================
  // TICKET PREVIEW STATE
  // =====================================================

  const [showTicketPreview, setShowTicketPreview] =
    useState(false);

  // =====================================================
  // OFFERS STATE
  // =====================================================

  const [showOffers, setShowOffers] =
    useState(false);

  const [selectedOffer, setSelectedOffer] =
    useState(null);

  // =====================================================
  // CURRENT USER
  // =====================================================

  const getCurrentUser = () => {
    try {
      return JSON.parse(
        localStorage.getItem("user") || "{}"
      );
    } catch {
      return {};
    }
  };

  const getCurrentUserId = () => {
    const user = getCurrentUser();

    return (
      user?._id ||
      user?.id ||
      user?.userId ||
      user?.email ||
      "guest"
    );
  };

  // =====================================================
  // USED OFFERS STORAGE
  // =====================================================

  const getUsedOffersStorageKey = () => {
    return `cricfusion_used_offers_${String(
      getCurrentUserId()
    )}`;
  };

  const getUsedOffers = () => {
    try {
      const storedOffers =
        localStorage.getItem(
          getUsedOffersStorageKey()
        );

      if (!storedOffers) {
        return [];
      }

      const parsedOffers =
        JSON.parse(storedOffers);

      return Array.isArray(parsedOffers)
        ? parsedOffers
        : [];
    } catch {
      return [];
    }
  };

  const [usedOffers, setUsedOffers] =
    useState(() => getUsedOffers());

  // =====================================================
  // BOOKING HISTORY
  // =====================================================

  const getBookingHistoryStorageKey = () => {
    return `cricfusion_successful_bookings_${String(
      getCurrentUserId()
    )}`;
  };

  const getSuccessfulBookings = () => {
    try {
      const storedBookings =
        localStorage.getItem(
          getBookingHistoryStorageKey()
        );

      if (!storedBookings) {
        return [];
      }

      const parsedBookings =
        JSON.parse(storedBookings);

      return Array.isArray(parsedBookings)
        ? parsedBookings
        : [];
    } catch {
      return [];
    }
  };

  const [successfulBookings, setSuccessfulBookings] =
    useState(() => getSuccessfulBookings());

  // =====================================================
  // USER POINTS
  // =====================================================

  const getPointsStorageKey = () => {
    return `cricfusion_points_${String(
      getCurrentUserId()
    )}`;
  };

  const getUserPoints = () => {
    try {
      const storedPoints =
        localStorage.getItem(
          getPointsStorageKey()
        );

      return Number(
        storedPoints || 0
      );
    } catch {
      return 0;
    }
  };

  const [userPoints, setUserPoints] =
    useState(() => getUserPoints());

  // =====================================================
  // REFERRAL ELIGIBILITY
  // =====================================================

  const getReferralEligibility = () => {
    try {
      return (
        localStorage.getItem(
          `cricfusion_referral_eligible_${String(
            getCurrentUserId()
          )}`
        ) === "true"
      );
    } catch {
      return false;
    }
  };

  const [referralEligible] =
    useState(() => getReferralEligibility());

  // =====================================================
  // OFFERS
  // =====================================================

  const offers = [
    {
      code: "GROUP10",
      title: "Group Booking Offer",
      description:
        "Get 10% off your ticket amount when booking 4 or more seats.",
      type: "percentage",
      value: 10,
      condition:
        "Book 4 or more seats",
    },

    {
      code: "PARKING50",
      title: "Parking Offer",
      description:
        "Get ₹50 off when you reserve a parking slot.",
      type: "fixed",
      value: 50,
      condition:
        "Select a parking slot",
    },

    {
      code: "BIGBOOKING",
      title: "Big Booking Offer",
      description:
        "Get ₹200 off when your ticket amount is ₹2,000 or more.",
      type: "fixed",
      value: 200,
      condition:
        "Ticket amount must be ₹2,000 or more",
    },

    {
      code: "NEWUSER100",
      title: "New User Offer",
      description:
        "Get ₹100 off on your first booking.",
      type: "fixed",
      value: 100,
      condition:
        "Available only on your first booking",
    },

    {
      code: "REFER50",
      title: "Refer & Earn",
      description:
        "Refer a friend and get ₹50 off.",
      type: "fixed",
      value: 50,
      condition:
        "Valid referral reward must be available",
    },

    {
      code: "POINTS10",
      title: "Points Offer",
      description:
        "Earn 10 points on every successful booking. 100 points = ₹10.",
      type: "points",
      value: 10,
      condition:
        "Redeem 100 points for ₹10",
    },
  ];

  // =====================================================
  // PARKING CHECK
  // =====================================================

  const hasParking =
    Boolean(parkingData) &&
    Boolean(
      parkingData?.slotId ||
      parkingData?._id ||
      parkingData?.id ||
      parkingData?.parkingId ||
      parkingData?.parkingSlotId ||
      parking?.slotNumber ||
      parking?.number ||
      parking?.slotNo ||
      parking?.parkingSlotNumber
    );

  // =====================================================
  // TEAM / MATCH DISPLAY
  // =====================================================

  const getTeamName = (team) => {
    if (!team) {
      return null;
    }

    if (typeof team === "string") {
      return team;
    }

    return (
      team?.name ||
      team?.shortName ||
      team?.teamName ||
      null
    );
  };

  const team1 =
    getTeamName(match?.team1) ||
    getTeamName(match?.teamA) ||
    getTeamName(match?.homeTeam) ||
    "Team A";

  const team2 =
    getTeamName(match?.team2) ||
    getTeamName(match?.teamB) ||
    getTeamName(match?.awayTeam) ||
    "Team B";

  const matchName =
    `${team1} vs ${team2}`;

  // =====================================================
  // MATCH DATE / TIME
  // =====================================================

  const matchDate =
    match?.date ||
    match?.matchDate ||
    match?.startDate ||
    null;

  const matchTime =
    match?.time ||
    match?.matchTime ||
    match?.startTime ||
    null;

  const formattedMatchDate =
    useMemo(() => {
      if (!matchDate) {
        return "Date not available";
      }

      const dateValue =
        new Date(matchDate);

      if (
        Number.isNaN(
          dateValue.getTime()
        )
      ) {
        return String(matchDate);
      }

      return dateValue.toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }
      );
    }, [matchDate]);

  // =====================================================
  // SEAT TOTAL
  // =====================================================

  const seatTotal =
    useMemo(() => {
      const calculatedTotal =
        seats.reduce(
          (total, seat) =>
            total +
            Number(
              seat?.price ||
              seat?.amount ||
              0
            ),
          0
        );

      if (calculatedTotal > 0) {
        return calculatedTotal;
      }

      return Number(
        bookingData?.seatTotal ||
        bookingData?.ticketAmount ||
        0
      );
    }, [seats, bookingData]);

  // =====================================================
  // PARKING DETAILS
  // =====================================================

  const parkingSlotNumber =
    parking?.slotNumber ||
    parking?.number ||
    parking?.slotNo ||
    parking?.parkingSlotNumber ||
    (typeof parkingData?.slot === "string"
      ? parkingData.slot
      : null) ||
    bookingData?.parkingSlotNumber ||
    bookingData?.slotNumber ||
    null;

  // =====================================================
  // PARKING VEHICLE TYPE
  // =====================================================

  const parkingVehicleType =
    parkingData?.vehicleType ||
    parking?.vehicleType ||
    parking?.type ||
    parking?.vehicle ||
    bookingData?.parkingVehicleType ||
    bookingData?.vehicleType ||
    null;

  // =====================================================
  // PARKING ID
  // =====================================================

  const getParkingId = () => {
    return (
      parkingData?.slotId ||
      parkingData?._id ||
      parkingData?.id ||
      parkingData?.parkingId ||
      parkingData?.parkingSlotId ||
      parking?._id ||
      parking?.id ||
      parking?.parkingId ||
      parking?.parkingSlotId ||
      bookingData?.parkingId ||
      null
    );
  };

  // =====================================================
  // PARKING PRICE
  // =====================================================

  const parkingTotal =
    useMemo(() => {
      const parkingPrice =
        parkingData?.price ??
        parkingData?.amount ??
        parkingData?.parkingPrice ??
        parkingData?.parkingAmount ??
        parking?.price ??
        parking?.amount ??
        parking?.parkingPrice ??
        parking?.parkingAmount ??
        bookingData?.parkingAmount ??
        bookingData?.parkingPrice ??
        0;

      return Number(
        parkingPrice || 0
      );
    }, [
      parkingData,
      parking,
      bookingData,
    ]);

  // =====================================================
  // OFFER CONDITIONS
  // =====================================================

  const isOfferConditionSatisfied = (
    offer
  ) => {
    if (offer.code === "GROUP10") {
      return seats.length >= 4;
    }

    if (offer.code === "PARKING50") {
      return hasParking;
    }

    if (offer.code === "BIGBOOKING") {
      return seatTotal >= 2000;
    }

    if (offer.code === "NEWUSER100") {
      return successfulBookings.length === 0;
    }

    if (offer.code === "REFER50") {
      return referralEligible;
    }

    if (offer.code === "POINTS10") {
      return userPoints >= 100;
    }

    return false;
  };

  // =====================================================
  // CHECK USED OFFER
  // =====================================================

  const isOfferAlreadyUsed = (
    offerCode
  ) => {
    return usedOffers.includes(
      offerCode
    );
  };

  // =====================================================
  // OFFER STATUS
  // =====================================================

  const getOfferStatus = (
    offer
  ) => {
    if (
      isOfferAlreadyUsed(
        offer.code
      )
    ) {
      return "used";
    }

    if (
      !isOfferConditionSatisfied(
        offer
      )
    ) {
      return "condition";
    }

    return "available";
  };

  // =====================================================
  // APPLY OFFER
  // =====================================================

  const handleApplyOffer = (
    offer
  ) => {
    setError("");

    // ONLY ONE OFFER PER PAYMENT
    if (
      selectedOffer &&
      selectedOffer.code !== offer.code
    ) {
      setError(
        "Only one offer can be applied to one payment."
      );

      return;
    }

    if (
      isOfferAlreadyUsed(
        offer.code
      )
    ) {
      setError(
        `You have already used the ${offer.code} offer. The same offer cannot be used again.`
      );

      return;
    }

    if (
      !isOfferConditionSatisfied(
        offer
      )
    ) {
      setError(
        `The ${offer.code} offer cannot be applied because its condition is not satisfied.`
      );

      return;
    }

    setSelectedOffer(
      offer
    );
  };

  // =====================================================
  // REMOVE OFFER
  // =====================================================

  const handleRemoveOffer = () => {
    setSelectedOffer(null);
  };

  // =====================================================
  // OFFER DISCOUNT
  // =====================================================

  const offerDiscount =
    useMemo(() => {
      if (!selectedOffer) {
        return 0;
      }

      if (
        isOfferAlreadyUsed(
          selectedOffer.code
        )
      ) {
        return 0;
      }

      if (
        !isOfferConditionSatisfied(
          selectedOffer
        )
      ) {
        return 0;
      }

      if (
        selectedOffer.type ===
        "percentage"
      ) {
        return Math.round(
          (seatTotal *
            selectedOffer.value) /
            100
        );
      }

      if (
        selectedOffer.type ===
        "fixed"
      ) {
        return Math.min(
          Number(
            selectedOffer.value || 0
          ),
          seatTotal +
            parkingTotal
        );
      }

      if (
        selectedOffer.type ===
        "points"
      ) {
        return 10;
      }

      return 0;
    }, [
      selectedOffer,
      seatTotal,
      parkingTotal,
      usedOffers,
      seats.length,
      hasParking,
      successfulBookings.length,
      referralEligible,
      userPoints,
    ]);
      // =====================================================
  // GST CALCULATION
  // =====================================================

  
const gstRate = useMemo(() => {
  const tournamentType = String(
    match?.tournamentType ||
    match?.tournament?.type ||
    ""
  ).toUpperCase();

  if (tournamentType === "IPL") {
    return 40;
  }

  if (tournamentType === "WPL") {
    return 18;
  }

  return 0;
}, [match]);


  const taxableAmount = useMemo(() => {
    const ticketDiscount =
      selectedOffer?.code === "PARKING50"
        ? 0
        : Math.min(
            offerDiscount,
            seatTotal
          );

    return Math.max(
      0,
      seatTotal - ticketDiscount
    );
  }, [
    selectedOffer,
    offerDiscount,
    seatTotal,
  ]);

  const gstAmount = useMemo(() => {
    return Math.round(
      taxableAmount * gstRate / 100
    );
  }, [
    taxableAmount,
    gstRate,
  ]);

  // =====================================================
  // FINAL TOTAL
  // =====================================================
  // =====================================================
  // FINAL TOTAL INCLUDING GST
  // =====================================================

  const totalAmount = useMemo(() => {
    return Math.max(
      0,
      seatTotal +
        parkingTotal -
        offerDiscount +
        gstAmount
    );
  }, [
    seatTotal,
    parkingTotal,
    offerDiscount,
    gstAmount,
  ]);
  // =====================================================
  // TOKEN
  // =====================================================

  const getToken = () => {
    return localStorage.getItem(
      "token"
    );
  };

  // =====================================================
  // GET SEAT IDS
  // =====================================================

  const getSeatIds = () => {
    return seats
      .map(
        (seat) =>
          seat?._id ||
          seat?.id ||
          seat?.seatId ||
          null
      )
      .filter(Boolean);
  };

  // =====================================================
  // FORMAT CURRENCY
  // =====================================================

  const formatAmount = (amount) => {
    return `₹${Number(
      amount || 0
    ).toLocaleString("en-IN")}`;
  };

  // =====================================================
  // FORMAT VEHICLE TYPE
  // =====================================================

  const formatVehicleType = (
    type
  ) => {
    if (!type) {
      return "Vehicle";
    }

    const value =
      String(type);

    return (
      value.charAt(0).toUpperCase() +
      value.slice(1)
    );
  };

  // =====================================================
  // LOAD RAZORPAY CHECKOUT
  // =====================================================

  const loadRazorpayScript =
    () => {
      return new Promise(
        (resolve) => {
          if (
            window.Razorpay
          ) {
            resolve(true);
            return;
          }

          const existingScript =
            document.querySelector(
              'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
            );

          if (existingScript) {
            existingScript.onload = () =>
              resolve(
                Boolean(
                  window.Razorpay
                )
              );

            existingScript.onerror = () =>
              resolve(false);

            return;
          }

          const script =
            document.createElement(
              "script"
            );

          script.src =
            "https://checkout.razorpay.com/v1/checkout.js";

          script.async = true;

          script.onload = () =>
            resolve(
              Boolean(
                window.Razorpay
              )
            );

          script.onerror = () =>
            resolve(false);

          document.body.appendChild(
            script
          );
        }
      );
    };

  // =====================================================
  // VALIDATE BOOKING
  // =====================================================

  const validateBooking =
    () => {
      setError("");

      if (!matchId) {
        setError(
          "Match information is missing."
        );

        return false;
      }

      if (
        !Array.isArray(seats) ||
        seats.length === 0
      ) {
        setError(
          "No seats are selected."
        );

        return false;
      }

      const seatIds =
        getSeatIds();

      if (
        seatIds.length !==
        seats.length
      ) {
        setError(
          "One or more selected seats are missing their database ID."
        );

        return false;
      }

      const token =
        getToken();

      if (!token) {
        setError(
          "Please login before making payment."
        );

        return false;
      }

      // -------------------------------------
      // TERMS
      // -------------------------------------

      if (!agreeTerms) {
        setError(
          "Please agree to the Terms & Conditions before making payment."
        );

        return false;
      }

      return true;
    };

  // =====================================================
  // CREATE PENDING BOOKING
  // =====================================================

  const createPendingBooking =
    async () => {
      const token =
        getToken();

      const seatIds =
        getSeatIds();

      const selectedParkingId =
        getParkingId();

      const body = {
        matchId,
        seatIds,

        // -----------------------------------
        // OFFER INFORMATION
        // -----------------------------------

        discountAmount:
          offerDiscount,

        offerCode:
          selectedOffer?.code ||
          "",
      };

      if (
        selectedParkingId
      ) {
        body.parkingId =
          selectedParkingId;
      }

      console.log(
        "Creating pending booking:",
        body
      );

      const response =
        await fetch(
          `${API_URL}/bookings`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body:
              JSON.stringify(body),
          }
        );

      const data =
        await response.json();

      console.log(
        "PENDING BOOKING RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data?.message ||
          "Unable to create booking."
        );
      }

      const booking =
        data?.booking;

      if (!booking?._id) {
        throw new Error(
          "Booking was created but booking ID is missing."
        );
      }

      return booking;
    };

  // =====================================================
  // CREATE RAZORPAY ORDER
  // =====================================================

  const createRazorpayOrder =
    async (
      bookingId
    ) => {
      const token =
        getToken();

      const response =
        await fetch(
          `${API_URL}/bookings/${bookingId}/payment/order`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      const data =
        await response.json();

      console.log(
        "RAZORPAY ORDER RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data?.message ||
          "Unable to create Razorpay payment order."
        );
      }

      if (
        !data?.order_id ||
        !data?.key_id
      ) {
        throw new Error(
          "Razorpay order information is incomplete."
        );
      }

      return data;
    };

  // =====================================================
  // VERIFY RAZORPAY PAYMENT
  // =====================================================

  const verifyRazorpayPayment =
    async (
      bookingId,
      paymentResponse
    ) => {
      const token =
        getToken();

      const response =
        await fetch(
          `${API_URL}/bookings/${bookingId}/payment/verify`,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify({
              razorpay_payment_id:
                paymentResponse?.razorpay_payment_id,

              razorpay_order_id:
                paymentResponse?.razorpay_order_id,

              razorpay_signature:
                paymentResponse?.razorpay_signature,
            }),
          }
        );

      const data =
        await response.json();

      console.log(
        "RAZORPAY VERIFY RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data?.message ||
          "Payment verification failed."
        );
      }

      const confirmedBooking =
        data?.booking;

      if (
        !confirmedBooking?._id
      ) {
        throw new Error(
          "Payment was verified but booking confirmation data is missing."
        );
      }

      return confirmedBooking;
    };

  // =====================================================
  // CANCEL PENDING BOOKING
  // =====================================================

  const cancelPendingBooking =
    async (
      bookingId
    ) => {
      if (!bookingId) {
        return;
      }

      try {
        const token =
          getToken();

        const response =
          await fetch(
            `${API_URL}/bookings/${bookingId}/cancel`,
            {
              method: "PUT",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        const data =
          await response.json().catch(
            () => ({})
          );

        if (!response.ok) {
          console.warn(
            "Cancel booking response:",
            data
          );
        }

        console.log(
          "Pending booking cancelled:",
          bookingId
        );
      } catch (cancelError) {
        console.warn(
          "Unable to cancel pending booking:",
          cancelError
        );
      }
    };

  // =====================================================
  // SAVE SUCCESSFUL BOOKING
  // =====================================================

  const saveSuccessfulBooking =
    (booking) => {
      const updatedBookings = [
        ...successfulBookings,
        booking?._id ||
          `booking_${Date.now()}`,
      ];

      localStorage.setItem(
        getBookingHistoryStorageKey(),
        JSON.stringify(
          updatedBookings
        )
      );

      setSuccessfulBookings(
        updatedBookings
      );
    };

  // =====================================================
  // ADD BOOKING POINTS
  // =====================================================

  const addBookingPoints =
    () => {
      const updatedPoints =
        userPoints + 10;

      localStorage.setItem(
        getPointsStorageKey(),
        String(updatedPoints)
      );

      setUserPoints(
        updatedPoints
      );

      return updatedPoints;
    };

  // =====================================================
  // REDEEM POINTS
  // =====================================================

  const redeemPointsIfUsed =
    () => {
      if (
        selectedOffer?.code !==
        "POINTS10"
      ) {
        return;
      }

      if (
        userPoints < 100
      ) {
        return;
      }

      const updatedPoints =
        userPoints - 100;

      localStorage.setItem(
        getPointsStorageKey(),
        String(updatedPoints)
      );

      setUserPoints(
        updatedPoints
      );
    };

  // =====================================================
  // MARK USED OFFER
  // =====================================================

  const saveUsedOffer =
    () => {
      if (!selectedOffer) {
        return;
      }

      if (
        offerDiscount <= 0
      ) {
        return;
      }

      if (
        isOfferAlreadyUsed(
          selectedOffer.code
        )
      ) {
        return;
      }

      const updatedUsedOffers = [
        ...usedOffers,
        selectedOffer.code,
      ];

      localStorage.setItem(
        getUsedOffersStorageKey(),
        JSON.stringify(
          updatedUsedOffers
        )
      );

      setUsedOffers(
        updatedUsedOffers
      );
    };

  // =====================================================
  // HANDLE PAYMENT
  // =====================================================

  const handlePayment =
    async () => {
      if (processing) {
        return;
      }

      const valid =
        validateBooking();

      if (!valid) {
        return;
      }

      let pendingBookingId =
        null;

      let paymentFinished =
        false;

      let bookingCancelled =
        false;

      const cancelOnce =
        async () => {
          if (
            bookingCancelled ||
            !pendingBookingId
          ) {
            return;
          }

          bookingCancelled =
            true;

          const bookingIdToCancel =
            pendingBookingId;

          pendingBookingId =
            null;

          await cancelPendingBooking(
            bookingIdToCancel
          );
        };

      try {
        setProcessing(true);
        setError("");

        // -----------------------------------
        // STEP 1
        // CREATE PENDING BOOKING
        // -----------------------------------

        const pendingBooking =
          await createPendingBooking();

        pendingBookingId =
          pendingBooking?._id;

        console.log(
          "PENDING BOOKING CREATED:",
          pendingBooking
        );

        // -----------------------------------
        // STEP 2
        // LOAD RAZORPAY CHECKOUT
        // -----------------------------------

        const razorpayLoaded =
          await loadRazorpayScript();

        if (!razorpayLoaded) {
          throw new Error(
            "Razorpay Checkout could not be loaded. Please check your internet connection and try again."
          );
        }

        // -----------------------------------
        // STEP 3
        // CREATE RAZORPAY TEST ORDER
        // -----------------------------------

        const razorpayOrder =
          await createRazorpayOrder(
            pendingBooking._id
          );

        console.log(
          "RAZORPAY TEST ORDER CREATED:",
          razorpayOrder
        );

        // -----------------------------------
        // CURRENT USER
        // -----------------------------------

        const currentUser =
          getCurrentUser();

        // -----------------------------------
        // RAZORPAY CHECKOUT OPTIONS
        // -----------------------------------

        const options = {
          key:
            razorpayOrder.key_id,

          amount:
            razorpayOrder.amount,

          currency:
            razorpayOrder.currency ||
            "INR",

          name:
            "CricFusion",

          description:
            `${matchName} - IPL / WPL Ticket Booking`,

          order_id:
            razorpayOrder.order_id,

          prefill: {
            name:
              currentUser?.name ||
              currentUser?.fullName ||
              "",

            email:
              currentUser?.email ||
              "",

            contact:
              currentUser?.phone ||
              currentUser?.mobile ||
              currentUser?.contact ||
              "",
          },

          notes: {
            bookingReference:
              pendingBooking?.bookingReference ||
              "",

            bookingId:
              pendingBooking?._id ||
              "",
          },

          theme: {
            color: "#7c3aed",
          },

          // ---------------------------------
          // SUCCESSFUL TEST PAYMENT
          // ---------------------------------

          handler:
            async function (
              razorpayResponse
            ) {
              if (
                paymentFinished
              ) {
                return;
              }

              try {
                console.log(
                  "RAZORPAY PAYMENT RESPONSE:",
                  razorpayResponse
                );

                // -----------------------------
                // VERIFY PAYMENT
                // -----------------------------

                const confirmedBooking =
                  await verifyRazorpayPayment(
                    pendingBooking._id,
                    razorpayResponse
                  );

                paymentFinished =
                  true;

                pendingBookingId =
                  null;

                console.log(
                  "CONFIRMED BOOKING:",
                  confirmedBooking
                );

                // -----------------------------
                // CLEAR OLD SEAT SELECTION
                // -----------------------------

                const seatSelectionKeys =
                  [
                    `cricfusion_selected_seats_${String(
                      matchId
                    )}`,

                    `cricfusion_selected_seats_${String(
                      match?._id ||
                      match?.id ||
                      matchId
                    )}`,
                  ];

                seatSelectionKeys.forEach(
                  (key) => {
                    try {
                      sessionStorage.removeItem(
                        key
                      );
                    } catch (
                      storageError
                    ) {
                      console.warn(
                        "Unable to clear seat selection storage:",
                        storageError
                      );
                    }
                  }
                );

                // -----------------------------
                // SAVE SUCCESSFUL BOOKING
                // -----------------------------

                saveSuccessfulBooking(
                  confirmedBooking
                );

                // -----------------------------
                // SAVE USED OFFER
                // -----------------------------

                saveUsedOffer();

                // -----------------------------
                // REDEEM POINTS
                // -----------------------------

                redeemPointsIfUsed();

                // -----------------------------
                // EARN 10 POINTS
                // -----------------------------

                addBookingPoints();

                // -----------------------------
                // SEND CONFIRMED BOOKING
                // TO APP
                // -----------------------------

                if (
                  typeof onSuccess ===
                  "function"
                ) {
                  onSuccess(
                    confirmedBooking
                  );
                }

                setProcessing(false);
              } catch (verifyError) {
                console.error(
                  "Razorpay verification error:",
                  verifyError
                );

                await cancelOnce();

                setProcessing(false);

                setError(
                  verifyError?.message ||
                  "Payment verification failed. Please try again."
                );
              }
            },

          // ---------------------------------
          // CHECKOUT DISMISSED
          // ---------------------------------

          modal: {
            ondismiss:
              async function () {
                if (
                  paymentFinished
                ) {
                  return;
                }

                console.log(
                  "Razorpay checkout dismissed."
                );

                await cancelOnce();

                setProcessing(false);

                setError(
                  "Payment was cancelled. Your booking has not been confirmed."
                );
              },
          },
        };

        // -----------------------------------
        // CREATE RAZORPAY CHECKOUT
        // -----------------------------------

        const razorpay =
          new window.Razorpay(
            options
          );

        // -----------------------------------
        // PAYMENT FAILED LISTENER
        // -----------------------------------

        razorpay.on(
          "payment.failed",
          async function (
            response
          ) {
            if (
              paymentFinished
            ) {
              return;
            }

            console.error(
              "RAZORPAY PAYMENT FAILED:",
              response
            );

            await cancelOnce();

            setProcessing(false);

            setError(
              response?.error?.description ||
              "Razorpay test payment failed. Please try again."
            );
          }
        );

        // -----------------------------------
        // OPEN RAZORPAY CHECKOUT
        // -----------------------------------

        razorpay.open();
      } catch (err) {
        console.error(
          "Payment / booking error:",
          err
        );

        await cancelOnce();

        setError(
          err?.message ||
          "Payment failed. Please try again."
        );

        setProcessing(false);
      }
    };

  // =====================================================
  // BACK
  // =====================================================

  const handleBack = () => {
    if (processing) {
      return;
    }

    if (
      typeof onBack ===
      "function"
    ) {
      onBack();
    }
  };

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="payment-page">

      {/* HEADER */}

      <div className="payment-header">

        <button
          type="button"
          className="payment-back-btn"
          onClick={handleBack}
          disabled={processing}
        >
          Back ←
        </button>

        <div className="payment-header-content">

          <span className="payment-eyebrow">
            SECURE CHECKOUT
          </span>

          <h1>
            Complete Payment
          </h1>

          <p>
            {matchName}
          </p>

        </div>

      </div>

      {/* ERROR */}

      {error && (
        <div className="payment-error">
          {error}
        </div>
      )}

      {/* MAIN CONTENT */}

      <div className="payment-container">

        {/* LEFT — PAYMENT */}

        <section className="payment-card">

          <div className="payment-section-title">

            <span>
              PAYMENT
            </span>

            <h2>
              Complete your booking
            </h2>

            <p>
              Review your booking summary and continue with secure Razorpay Test Checkout.
            </p>

          </div>

          {/* =====================================================
              OFFERS
          ===================================================== */}

          <div className="payment-offers">

            <button
              type="button"
              className="payment-offers-button"
              onClick={() =>
                setShowOffers(
                  (previous) =>
                    !previous
                )
              }
              disabled={processing}
            >

              <span>
                🎁 Offers
              </span>

              <span>
                {showOffers
                  ? "▲"
                  : "▼"}
              </span>

            </button>

            {showOffers && (
              <div className="payment-offers-list">

                {offers.map((offer) => {

                  const status =
                    getOfferStatus(
                      offer
                    );

                  const isSelected =
                    selectedOffer?.code ===
                    offer.code;

                  return (
                    <div
                      key={offer.code}
                      className="payment-offer-card"
                    >

                      <div className="payment-offer-content">

                        <strong>
                          {offer.title}
                        </strong>

                        <span>
                          {offer.description}
                        </span>

                        <small>
                          Condition:{" "}
                          {offer.condition}
                        </small>

                        {offer.code ===
                          "POINTS10" && (
                          <small>
                            Your points:{" "}
                            {userPoints}
                          </small>
                        )}

                      </div>

                      <div className="payment-offer-action">

                        {status === "used" ? (

                          <span className="payment-offer-status">
                            Already Used
                          </span>

                        ) : status === "condition" ? (

                          <span className="payment-offer-status">
                            Condition Not Met
                          </span>

                        ) : isSelected ? (

                          <button
                            type="button"
                            onClick={
                              handleRemoveOffer
                            }
                            disabled={
                              processing
                            }
                          >
                            Remove
                          </button>

                        ) : (

                          <button
                            type="button"
                            onClick={() =>
                              handleApplyOffer(
                                offer
                              )
                            }
                            disabled={
                              processing
                            }
                          >
                            Apply
                          </button>

                        )}

                      </div>

                    </div>
                  );
                })}

              </div>
            )}

          </div>

          {/* SECURITY */}

          <div className="payment-security">

            <span>
              🔒
            </span>

            <div>

              <strong>
                Secure Checkout
              </strong>

              <p>
                Razorpay Test Mode securely handles the payment checkout.
              </p>

            </div>

          </div>

          {/* TICKET PREVIEW */}

          <div className="ticket-preview-section">

            <button
              type="button"
              className="ticket-preview-btn"
              onClick={() =>
                setShowTicketPreview(true)
              }
              disabled={processing}
            >

              <span>
                Preview Ticket
              </span>

              <span className="ticket-preview-arrow">
                →
              </span>

            </button>

          </div>

          {/* TERMS & CONDITIONS */}

          <div className="payment-terms">

            <button
              type="button"
              className="terms-toggle-btn"
              onClick={() =>
                setShowTerms(
                  (previous) =>
                    !previous
                )
              }
              disabled={processing}
            >

              <span>
                Terms &amp; Conditions
              </span>

              <span className="terms-arrow">
                {showTerms
                  ? "▲"
                  : "▼"}
              </span>

            </button>

            {showTerms && (
              <div className="terms-details">

                <p>
                  <strong>1.</strong>{" "}
                  Tickets are subject to seat availability.
                </p>

                <p>
                  <strong>2.</strong>{" "}
                  Selected seats are temporarily reserved during checkout.
                </p>

                <p>
                  <strong>3.</strong>{" "}
                  Booking confirmation is generated only after successful payment.
                </p>

                <p>
                  <strong>4.</strong>{" "}
                  Please verify your match and seat details before completing the booking.
                </p>

                <p>
                  <strong>5.</strong>{" "}
                  Parking availability is subject to the selected parking slot.
                </p>

                <p>
                  <strong>6.</strong>{" "}
                  Once the booking is confirmed, your digital ticket will be generated.
                </p>

              </div>
            )}

            <label className="terms-checkbox">

              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(event) =>
                  setAgreeTerms(
                    event.target.checked
                  )
                }
                disabled={processing}
              />

              <span>
                I agree to the Terms &amp; Conditions
              </span>

            </label>

          </div>

        </section>

        {/* RIGHT — BOOKING SUMMARY */}

        <aside className="payment-summary">

          <span className="summary-badge">
            BOOKING SUMMARY
          </span>

          <h2>
            {matchName}
          </h2>

          {/* MATCH */}

          <div className="payment-summary-block">

            <span>
              MATCH
            </span>

            <strong>
              {matchName}
            </strong>

          </div>

          {/* DATE */}

          <div className="payment-summary-block">

            <span>
              DATE
            </span>

            <strong>
              {formattedMatchDate}

              {matchTime
                ? ` • ${matchTime}`
                : ""}

            </strong>

          </div>

          {/* STADIUM */}

          <div className="payment-summary-block">

            <span>
              STADIUM
            </span>

            <strong>
              {stadiumName}
            </strong>

          </div>

          {/* SEATS */}

          <div className="payment-summary-block">

            <span>
              SELECTED SEATS ({seats.length})
            </span>

            {seats.length > 0 ? (

              <div className="payment-seat-list">

                {seats.map(
                  (
                    seat,
                    index
                  ) => {

                    const seatNumber =
                      seat?.seatNumber ||
                      seat?.number ||
                      `Seat ${index + 1}`;

                    const section =
                      seat?.section ||
                      seat?.stand ||
                      "";

                    const price =
                      Number(
                        seat?.price ||
                        seat?.amount ||
                        0
                      );

                    return (
                      <div
                        key={
                          seat?._id ||
                          seat?.id ||
                          `${seatNumber}-${index}`
                        }
                      >

                        <span>
                          {section
                            ? `${section} • ${seatNumber}`
                            : seatNumber}
                        </span>

                        <strong>
                          {formatAmount(
                            price
                          )}
                        </strong>

                      </div>
                    );
                  }
                )}

              </div>

            ) : (

              <strong>
                No seats selected
              </strong>

            )}

          </div>

          {/* PARKING */}

          <div className="payment-summary-block">

            <span>
              PARKING
            </span>

            {parkingSlotNumber ? (

              <div className="payment-parking-info">

                <div>

                  <strong>
                    Slot {parkingSlotNumber}
                  </strong>

                  <span>
                    {formatVehicleType(
                      parkingVehicleType
                    )}
                  </span>

                </div>

                <strong>
                  {formatAmount(
                    parkingTotal
                  )}
                </strong>

              </div>

            ) : (

              <strong>
                No parking selected
              </strong>

            )}

          </div>

          {/* TOTALS */}

          <div className="payment-total-box">

            <div>

              <span>
                Ticket Amount
              </span>

              <strong>
                {formatAmount(
                  seatTotal
                )}
              </strong>

            </div>

            <div>

              <span>
                Parking Amount
              </span>

              <strong>
                {formatAmount(
                  parkingTotal
                )}
              </strong>

            </div>

            {offerDiscount > 0 && (
              <div>

                <span>
                  Offer Discount
                </span>

                <strong>
                  -{formatAmount(
                    offerDiscount
                  )}
                </strong>

              </div>
            )}
                        <div>
              <span>
                GST ({gstRate}%)
              </span>

              <strong>
                {formatAmount(gstAmount)}
              </strong>
            </div>

            <div className="payment-grand-total">

              <span>
                Grand Total
              </span>

              <strong>
                {formatAmount(
                  totalAmount
                )}
              </strong>

            </div>

          </div>

          {/* =====================================================
              PAY BUTTON
          ===================================================== */}

          <button
            type="button"
            className="pay-now-btn"
            onClick={handlePayment}
            disabled={
              processing ||
              !agreeTerms
            }
          >

            {processing
              ? "Opening Secure Checkout..."
              : `Pay ${formatAmount(
                  totalAmount
                )}`}

          </button>

          {processing && (
            <p className="payment-processing-note">
              Creating your booking and opening Razorpay Test Checkout...
            </p>
          )}

        </aside>

      </div>

      {/* =====================================================
          HORIZONTAL TICKET PREVIEW POPUP
      ===================================================== */}

      {showTicketPreview && (

        <div
          className="ticket-preview-overlay"
          onClick={() =>
            setShowTicketPreview(false)
          }
        >

          <div
            className="ticket-preview-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="ticket-preview-modal-header">

              <div>

                <span className="ticket-preview-label">
                  TICKET PREVIEW
                </span>

                <h2>
                  Your CricFusion Ticket
                </h2>

              </div>

              <button
                type="button"
                className="ticket-preview-close"
                onClick={() =>
                  setShowTicketPreview(false)
                }
              >
                ×
              </button>

            </div>

            {/* =================================================
                SMALL HORIZONTAL REALISTIC TICKET
            ================================================= */}

            <div className="preview-ticket">

              {/* LEFT TICKET CONTENT */}

              <div className="preview-ticket-main">

                <div className="preview-ticket-top">

                  <div>

                    <div className="preview-ticket-brand">
                      CRIC<span>FUSION</span>
                    </div>

                    <div className="preview-ticket-type">
                      IPL / WPL DIGITAL TICKET
                    </div>

                  </div>

                  <div className="preview-ticket-status">
                    RESERVED
                  </div>

                </div>

                <div className="preview-ticket-match">

                  <span>
                    MATCH
                  </span>

                  <h3>
                    {matchName}
                  </h3>

                </div>

                <div className="preview-ticket-info-grid">

                  <div>

                    <span>
                      DATE
                    </span>

                    <strong>
                      {formattedMatchDate}
                    </strong>

                  </div>

                  <div>

                    <span>
                      TIME
                    </span>

                    <strong>
                      {matchTime ||
                        "Time not available"}
                    </strong>

                  </div>

                  <div className="preview-ticket-full">

                    <span>
                      STADIUM
                    </span>

                    <strong>
                      {stadiumName}
                    </strong>

                  </div>

                </div>

                <div className="preview-ticket-perforation">

                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>

                </div>

                <div className="preview-ticket-details">

                  <div className="preview-ticket-seat-area">

                    <span className="preview-ticket-section-title">
                      SEATS
                    </span>

                    {seats.length > 0 ? (

                      <div className="preview-ticket-seats">

                        {seats.map(
                          (
                            seat,
                            index
                          ) => {

                            const seatNumber =
                              seat?.seatNumber ||
                              seat?.number ||
                              `Seat ${index + 1}`;

                            const section =
                              seat?.section ||
                              seat?.stand ||
                              "";

                            return (
                              <div
                                key={
                                  seat?._id ||
                                  seat?.id ||
                                  `${seatNumber}-${index}`
                                }
                                className="preview-seat-item"
                              >

                                <strong>
                                  {seatNumber}
                                </strong>

                                {section && (
                                  <span>
                                    {section}
                                  </span>
                                )}

                              </div>
                            );
                          }
                        )}

                      </div>

                    ) : (

                      <p className="preview-ticket-empty">
                        No seats selected
                      </p>

                    )}

                  </div>

                  <div className="preview-ticket-parking">

                    <div>

                      <span>
                        PARKING
                      </span>

                      <strong>
                        {parkingSlotNumber
                          ? `Slot ${parkingSlotNumber}`
                          : "No parking"}
                      </strong>

                    </div>

                    {parkingSlotNumber && (

                      <div>

                        <span>
                          TYPE
                        </span>

                        <strong>
                          {formatVehicleType(
                            parkingVehicleType
                          )}
                        </strong>

                      </div>

                    )}

                  </div>

                </div>

              </div>

              {/* RIGHT QR / STUB */}

              <div className="preview-ticket-stub">

                <div className="preview-ticket-stub-label">
                  CRICFUSION
                </div>

                <div className="preview-ticket-qr">

                  <div className="qr-pattern">

                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>

                  </div>

                </div>

                <div className="preview-ticket-total">

                  <span>
                    TOTAL
                  </span>

                  <strong>
                    {formatAmount(
                      totalAmount
                    )}
                  </strong>

                </div>

                <small>
                  FINAL QR GENERATED AFTER PAYMENT
                </small>

              </div>

            </div>

            <button
              type="button"
              className="ticket-preview-done-btn"
              onClick={() =>
                setShowTicketPreview(false)
              }
            >
              Close Preview
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Payment;