const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },

    role: {
      type: String,
      enum: ["Batter", "Bowler", "All-rounder", "Wicket-keeper"],
      required: true,
    },

    battingStyle: {
      type: String,
      default: "",
      trim: true,
    },

    bowlingStyle: {
      type: String,
      default: "",
      trim: true,
    },

    speciality: {
      type: String,
      default: "",
      trim: true,
    },

    nationality: {
      type: String,
      default: "",
      trim: true,
    },

    photo: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Player", playerSchema);