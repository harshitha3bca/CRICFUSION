
// =====================================================
// BOOKING ROUTES
// =====================================================

const express = require("express");

const router = express.Router();

const {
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
} = require("../controllers/bookingController");

const { protect } = require("../middleware/authMiddleware");

// =====================================================
// CREATE PENDING BOOKING
// =====================================================

router.post(
  "/",
  protect,
  createBooking
);

// =====================================================
// RAZORPAY - CREATE TEST PAYMENT ORDER
// =====================================================

router.post(
  "/:id/payment/order",
  protect,
  createRazorpayOrder
);

// =====================================================
// RAZORPAY - VERIFY TEST PAYMENT
// =====================================================

router.post(
  "/:id/payment/verify",
  protect,
  verifyRazorpayPayment
);

// =====================================================
// CONFIRM BOOKING
// =====================================================

router.put(
  "/:id/confirm",
  protect,
  confirmBooking
);

// =====================================================
// SEND TICKET TO REGISTERED EMAIL
// =====================================================

router.post(
  "/:id/email-ticket",
  protect,
  sendTicketEmail
);

// =====================================================
// GET MY BOOKINGS
// =====================================================

router.get(
  "/my",
  protect,
  getMyBookings
);

// =====================================================
// PUBLIC TICKET
// IMPORTANT: Keep this BEFORE /:id
// =====================================================

router.get(
  "/ticket/:bookingReference",
  getPublicTicketByReference
);

// =====================================================
// ADMIN - GET ALL BOOKINGS
// Supports: GET /api/bookings/admin/all
// =====================================================

router.get(
  "/admin/all",
  protect,
  getAllBookings
);

// =====================================================
// GET ALL BOOKINGS (EXISTING ROUTE)
// Supports: GET /api/bookings
// =====================================================

router.get(
  "/",
  protect,
  getAllBookings
);

// =====================================================
// GET SINGLE BOOKING
// =====================================================

router.get(
  "/:id",
  protect,
  getBookingById
);

// =====================================================
// CANCEL BOOKING
// =====================================================

router.delete(
  "/:id",
  protect,
  cancelBooking
);

module.exports = router;
