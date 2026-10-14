const express = require("express");

const {
  register,
  sendOTP,
  verifyOTP,
  login,
  getMe,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

/* =====================================================
   REGISTRATION + EMAIL OTP
===================================================== */

router.post("/register", register);

router.post("/send-otp", sendOTP);

router.post("/verify-otp", verifyOTP);

/* =====================================================
   LOGIN
===================================================== */

router.post("/login", login);

/* =====================================================
   CURRENT USER
===================================================== */

router.get("/me", protect, getMe);

module.exports = router;