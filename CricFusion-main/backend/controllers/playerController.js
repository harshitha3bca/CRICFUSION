const Player = require("../models/Player");
const Team = require("../models/Team");

/* =====================================================
   GET ALL PLAYERS
===================================================== */

const getPlayers = async (req, res) => {
  try {
    const players = await Player.find()
      .populate("team", "name shortName logo tournamentType")
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      players,
    });
  } catch (error) {
    console.error("GET PLAYERS ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch players",
    });
  }
};

/* =====================================================
   GET PLAYERS BY TEAM
===================================================== */

const getPlayersByTeam = async (req, res) => {
  try {
    const { teamId } = req.params;

    if (!teamId) {
      return res.status(400).json({
        success: false,
        message: "Team ID is required",
      });
    }

    const team = await Team.findById(teamId);

    if (!team) {
      return res.status(404).json({
        success: false,
        message: "Team not found",
      });
    }

    const players = await Player.find({
      team: teamId,
    })
      .populate("team", "name shortName logo tournamentType")
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      players,
    });
  } catch (error) {
    console.error("GET PLAYERS BY TEAM ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch team players",
    });
  }
};

/* =====================================================
   GET SINGLE PLAYER
===================================================== */

const getPlayerById = async (req, res) => {
  try {
    const { id } = req.params;

    const player = await Player.findById(id).populate(
      "team",
      "name shortName logo tournamentType"
    );

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    res.status(200).json({
      success: true,
      player,
    });
  } catch (error) {
    console.error("GET PLAYER ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch player",
    });
  }
};

/* =====================================================
   CREATE PLAYER
===================================================== */

const createPlayer = async (req, res) => {
  try {
    console.log("=================================");
    console.log("CREATE PLAYER REQUEST RECEIVED");
    console.log("User:", req.user);
    console.log("Body:", req.body);
    console.log("=================================");

    const {
      name,
      team,
      role,
      battingStyle,
      bowlingStyle,
      speciality,
      nationality,
      photo,
    } = req.body;

    if (!name || !team || !role) {
      console.log("Missing required player fields");

      return res.status(400).json({
        success: false,
        message: "Name, team and role are required",
      });
    }

    const existingTeam = await Team.findById(team);

    if (!existingTeam) {
      console.log("TEAM NOT FOUND:", team);

      return res.status(400).json({
        success: false,
        message: "Selected team does not exist",
      });
    }

    console.log(
      "Team found:",
      existingTeam.name,
      existingTeam._id.toString()
    );

    const player = await Player.create({
      name: name.trim(),
      team,
      role,
      battingStyle: battingStyle ? battingStyle.trim() : "",
      bowlingStyle: bowlingStyle ? bowlingStyle.trim() : "",
      speciality: speciality ? speciality.trim() : "",
      nationality: nationality ? nationality.trim() : "",
      photo: photo ? photo.trim() : "",
    });

    console.log("PLAYER CREATED SUCCESSFULLY:", player._id);

    const populatedPlayer = await Player.findById(player._id).populate(
      "team",
      "name shortName logo tournamentType"
    );

    console.log("POPULATED PLAYER:", populatedPlayer);

    res.status(201).json({
      success: true,
      message: "Player created successfully",
      player: populatedPlayer,
    });
  } catch (error) {
    console.error("=================================");
    console.error("CREATE PLAYER ERROR:", error);
    console.error("=================================");

    res.status(500).json({
      success: false,
      message: error?.message || "Failed to create player",
    });
  }
};

/* =====================================================
   UPDATE PLAYER
===================================================== */

const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      team,
      role,
      battingStyle,
      bowlingStyle,
      speciality,
      nationality,
      photo,
    } = req.body;

    const player = await Player.findById(id);

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    if (team) {
      const existingTeam = await Team.findById(team);

      if (!existingTeam) {
        return res.status(400).json({
          success: false,
          message: "Selected team does not exist",
        });
      }

      player.team = team;
    }

    if (name !== undefined) {
      player.name = name.trim();
    }

    if (role !== undefined) {
      player.role = role;
    }

    if (battingStyle !== undefined) {
      player.battingStyle = battingStyle.trim();
    }

    if (bowlingStyle !== undefined) {
      player.bowlingStyle = bowlingStyle.trim();
    }

    if (speciality !== undefined) {
      player.speciality = speciality.trim();
    }

    if (nationality !== undefined) {
      player.nationality = nationality.trim();
    }

    if (photo !== undefined) {
      player.photo = photo.trim();
    }

    await player.save();

    const updatedPlayer = await Player.findById(player._id).populate(
      "team",
      "name shortName logo tournamentType"
    );

    res.status(200).json({
      success: true,
      message: "Player updated successfully",
      player: updatedPlayer,
    });
  } catch (error) {
    console.error("UPDATE PLAYER ERROR:", error);

    res.status(500).json({
      success: false,
      message: error?.message || "Failed to update player",
    });
  }
};

/* =====================================================
   DELETE PLAYER
===================================================== */

const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;

    const player = await Player.findById(id);

    if (!player) {
      return res.status(404).json({
        success: false,
        message: "Player not found",
      });
    }

    await Player.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Player deleted successfully",
    });
  } catch (error) {
    console.error("DELETE PLAYER ERROR:", error);

    res.status(500).json({
      success: false,
      message: error?.message || "Failed to delete player",
    });
  }
};

/* =====================================================
   EXPORTS
===================================================== */

module.exports = {
  getPlayers,
  getPlayersByTeam,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
};