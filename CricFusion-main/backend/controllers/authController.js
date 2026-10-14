const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const nodemailer = require("nodemailer");

const User = require("../models/User");
const EmailOTP = require("../models/EmailOTP");
const generateToken = require("../utils/generateToken");

/* =====================================================
   GMAIL TRANSPORTER
===================================================== */

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* =====================================================
   SEND OTP
===================================================== */

const sendOTP = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    /* Check if account already exists */
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    /* Generate 6-digit OTP */
    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    /* Hash OTP before storing it */
    const otpHash = crypto
      .createHash("sha256")
      .update(otp)
      .digest("hex");

    /* Hash password before temporarily storing it */
    const hashedPassword = await bcrypt.hash(password, 12);

    /* OTP expires after 5 minutes */
    const expiresAt = new Date(
      Date.now() + 5 * 60 * 1000
    );

    /* Remove any previous OTP for this email */
    await EmailOTP.deleteOne({
      email: normalizedEmail,
    });

    /* Save new OTP information */
    await EmailOTP.create({
      email: normalizedEmail,
      name: name.trim(),
      password: hashedPassword,
      otpHash,
      expiresAt,
    });

    /* Send OTP email */
    await transporter.sendMail({
      from: `"CricFusion" <${process.env.EMAIL_USER}>`,
      to: normalizedEmail,
      subject: "CricFusion Email Verification OTP",
      text: `Your CricFusion verification OTP is ${otp}. This OTP is valid for 5 minutes.`,
      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 600px;
          margin: auto;
          padding: 30px;
          background: #f5f3ff;
          border-radius: 12px;
        ">

          <h2 style="
            color: #7c3aed;
            margin-bottom: 10px;
          ">
            CricFusion Email Verification
          </h2>

          <p>
            Hello <strong>${name}</strong>,
          </p>

          <p>
            Thank you for registering with CricFusion.
            Use the OTP below to verify your email address.
          </p>

          <div style="
            margin: 25px 0;
            padding: 18px;
            background: #ffffff;
            border-radius: 10px;
            text-align: center;
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 8px;
            color: #7c3aed;
          ">
            ${otp}
          </div>

          <p>
            This OTP is valid for <strong>5 minutes</strong>.
          </p>

          <p style="color: #666;">
            If you did not request this verification, you can safely
            ignore this email.
          </p>

          <hr style="border: 0; border-top: 1px solid #ddd;" />

          <p style="
            font-size: 13px;
            color: #888;
          ">
            CricFusion — IPL & WPL Ticket Booking
          </p>

        </div>
      `,
    });

    res.status(200).json({
      success: true,
      message: "OTP sent successfully to your email",
    });
  } catch (error) {
    console.error("Send OTP error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to send OTP. Please try again.",
    });
  }
};

/* =====================================================
   VERIFY OTP
===================================================== */

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    /* Find pending registration */
    const pendingOTP = await EmailOTP.findOne({
      email: normalizedEmail,
    });

    if (!pendingOTP) {
      return res.status(400).json({
        success: false,
        message: "OTP not found or expired. Please request a new OTP.",
      });
    }

    /* Check expiry */
    if (new Date() > pendingOTP.expiresAt) {
      await EmailOTP.deleteOne({
        email: normalizedEmail,
      });

      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new OTP.",
      });
    }

    /* Hash entered OTP */
    const enteredOTPHash = crypto
      .createHash("sha256")
      .update(otp.toString())
      .digest("hex");

    /* Compare OTP */
    if (enteredOTPHash !== pendingOTP.otpHash) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP. Please try again.",
      });
    }

    /* Double-check that account doesn't already exist */
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      await EmailOTP.deleteOne({
        email: normalizedEmail,
      });

      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    /* Create verified user */
    const user = await User.create({
      name: pendingOTP.name,
      email: normalizedEmail,
      password: pendingOTP.password,
    });

    /* Remove OTP after successful verification */
    await EmailOTP.deleteOne({
      email: normalizedEmail,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Email verified and registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Verify OTP error:", error);

    res.status(500).json({
      success: false,
      message: "OTP verification failed",
    });
  }
};

/* =====================================================
   OLD REGISTER
   Kept temporarily so existing backend structure
   does not break. Frontend will use sendOTP + verifyOTP.
===================================================== */

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 6 characters",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Register error:", error);

    res.status(500).json({
      success: false,
      message: "Registration failed",
    });
  }
};

/* =====================================================
   LOGIN
   EXISTING CODE — KEPT UNCHANGED
===================================================== */

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Login failed",
    });
  }
};

/* =====================================================
   GET ME
   EXISTING CODE — KEPT UNCHANGED
===================================================== */

const getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

/* =====================================================
   EXPORTS
===================================================== */

module.exports = {
  register,
  sendOTP,
  verifyOTP,
  login,
  getMe,
};