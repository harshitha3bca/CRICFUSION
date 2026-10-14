const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const dotenv = require("dotenv");

const Team = require("./models/Team");
const Player = require("./models/Player");

dotenv.config();

/* =====================================================
   FIND PLAYERS.JSX
===================================================== */

const possiblePaths = [
  path.join(__dirname, "..", "src", "Players.jsx"),
  path.join(
    __dirname,
    "..",
    "frontend",
    "src",
    "Players.jsx"
  ),
  path.join(
    __dirname,
    "..",
    "client",
    "src",
    "Players.jsx"
  ),
];

const playersFilePath = possiblePaths.find(
  (filePath) => fs.existsSync(filePath)
);

if (!playersFilePath) {
  throw new Error(
    "Could not find Players.jsx. Please check that Players.jsx exists inside your frontend src folder."
  );
}

console.log(
  `Players.jsx found at: ${playersFilePath}`
);

/* =====================================================
   READ PLAYERS.JSX
===================================================== */

const fileContent = fs.readFileSync(
  playersFilePath,
  "utf8"
);

/* =====================================================
   EXTRACT A JAVASCRIPT OBJECT FROM A CONST

   Example:

   const IPL_PLAYERS = {
      ...
   };

   This function finds the opening { and then
   correctly matches the closing }.
===================================================== */

const extractObjectFromConst = (
  source,
  variableName
) => {
  const declaration =
    `const ${variableName}`;

  const declarationIndex =
    source.indexOf(declaration);

  if (declarationIndex === -1) {
    throw new Error(
      `Could not find ${variableName} in Players.jsx`
    );
  }

  const equalsIndex =
    source.indexOf(
      "=",
      declarationIndex
    );

  if (equalsIndex === -1) {
    throw new Error(
      `Could not find '=' after ${variableName}`
    );
  }

  const objectStart =
    source.indexOf(
      "{",
      equalsIndex
    );

  if (objectStart === -1) {
    throw new Error(
      `Could not find opening '{' for ${variableName}`
    );
  }

  let depth = 0;

  let inString = false;
  let stringCharacter = null;

  let inLineComment = false;
  let inBlockComment = false;

  let escaped = false;

  for (
    let i = objectStart;
    i < source.length;
    i++
  ) {
    const character =
      source[i];

    const nextCharacter =
      source[i + 1];

    /* =============================================
       LINE COMMENT
    ============================================= */

    if (inLineComment) {
      if (
        character === "\n" ||
        character === "\r"
      ) {
        inLineComment = false;
      }

      continue;
    }

    /* =============================================
       BLOCK COMMENT
    ============================================= */

    if (inBlockComment) {
      if (
        character === "*" &&
        nextCharacter === "/"
      ) {
        inBlockComment = false;
        i++;
      }

      continue;
    }

    /* =============================================
       STRING
    ============================================= */

    if (inString) {
      if (escaped) {
        escaped = false;
        continue;
      }

      if (character === "\\") {
        escaped = true;
        continue;
      }

      if (
        character === stringCharacter
      ) {
        inString = false;
        stringCharacter = null;
      }

      continue;
    }

    /* =============================================
       START COMMENT
    ============================================= */

    if (
      character === "/" &&
      nextCharacter === "/"
    ) {
      inLineComment = true;
      i++;
      continue;
    }

    if (
      character === "/" &&
      nextCharacter === "*"
    ) {
      inBlockComment = true;
      i++;
      continue;
    }

    /* =============================================
       START STRING
    ============================================= */

    if (
      character === '"' ||
      character === "'" ||
      character === "`"
    ) {
      inString = true;
      stringCharacter = character;
      continue;
    }

    /* =============================================
       OBJECT DEPTH
    ============================================= */

    if (character === "{") {
      depth++;
    }

    if (character === "}") {
      depth--;

      if (depth === 0) {
        return source.substring(
          objectStart,
          i + 1
        );
      }
    }
  }

  throw new Error(
    `Could not find the end of ${variableName}`
  );
};

/* =====================================================
   EXTRACT IPL DATA
===================================================== */

let IPL_PLAYERS;

try {
  const iplObject =
    extractObjectFromConst(
      fileContent,
      "IPL_PLAYERS"
    );

  IPL_PLAYERS =
    vm.runInNewContext(
      `(${iplObject})`
    );
} catch (error) {
  console.error(
    "\nUnable to read IPL_PLAYERS:"
  );

  console.error(
    error.message
  );

  process.exit(1);
}

/* =====================================================
   EXTRACT WPL DATA
===================================================== */

let WPL_PLAYERS;

try {
  const wplObject =
    extractObjectFromConst(
      fileContent,
      "WPL_PLAYERS"
    );

  WPL_PLAYERS =
    vm.runInNewContext(
      `(${wplObject})`
    );
} catch (error) {
  console.error(
    "\nUnable to read WPL_PLAYERS:"
  );

  console.error(
    error.message
  );

  process.exit(1);
}

/* =====================================================
   VALIDATE PLAYER DATA
===================================================== */

if (
  !IPL_PLAYERS ||
  typeof IPL_PLAYERS !== "object"
) {
  throw new Error(
    "IPL_PLAYERS could not be loaded."
  );
}

if (
  !WPL_PLAYERS ||
  typeof WPL_PLAYERS !== "object"
) {
  throw new Error(
    "WPL_PLAYERS could not be loaded."
  );
}

console.log(
  `IPL teams found: ${
    Object.keys(IPL_PLAYERS).length
  }`
);

console.log(
  `WPL teams found: ${
    Object.keys(WPL_PLAYERS).length
  }`
);

/* =====================================================
   COUNT PLAYERS BEFORE SEEDING
===================================================== */

const countPlayersInData = (
  teams
) => {
  return Object.values(teams).reduce(
    (total, team) => {
      return (
        total +
        (Array.isArray(team.players)
          ? team.players.length
          : 0)
      );
    },
    0
  );
};

console.log(
  `IPL players found: ${countPlayersInData(
    IPL_PLAYERS
  )}`
);

console.log(
  `WPL players found: ${countPlayersInData(
    WPL_PLAYERS
  )}`
);

/* =====================================================
   NORMALIZE ROLE
===================================================== */

const normalizeRole = (role) => {
  if (
    role === "Wicketkeeper-Batter" ||
    role === "Wicketkeeper Batter"
  ) {
    return "Wicket-keeper";
  }

  return role;
};

/* =====================================================
   SEED PLAYERS
===================================================== */

const seedPlayers = async () => {
  try {
    console.log("");
    console.log(
      "Connecting to MongoDB..."
    );

    await mongoose.connect(
      process.env.MONGO_URI
    );

    console.log(
      "MongoDB connected successfully."
    );

    console.log("");

    let insertedCount = 0;
    let updatedCount = 0;
    let skippedCount = 0;

    const leagues = [
      {
        name: "IPL",
        teams: IPL_PLAYERS,
      },
      {
        name: "WPL",
        teams: WPL_PLAYERS,
      },
    ];

    for (const league of leagues) {
      console.log("");
      console.log(
        `========== ${league.name} PLAYERS ==========`
      );

      for (const teamCode of Object.keys(
        league.teams
      )) {
        const teamData =
          league.teams[teamCode];

        /* =============================================
           FIND TEAM USING BOTH:

           shortName
           tournamentType

           This is important because MI, DC and RCB
           exist in both IPL and WPL.
        ============================================= */

        const team =
          await Team.findOne({
            shortName:
              teamCode.toUpperCase(),

            tournamentType:
              league.name,
          });

        if (!team) {
          console.log(
            `⚠️ Team not found: ${teamCode} (${league.name})`
          );

          skippedCount +=
            Array.isArray(teamData.players)
              ? teamData.players.length
              : 0;

          continue;
        }

        console.log(
          `\n${teamData.name} (${league.name})`
        );

        for (const player of teamData.players) {
          try {
            const normalizedRole =
              normalizeRole(
                player.role
              );

            /* =========================================
               VALID PLAYER ROLE
            ========================================= */

            const allowedRoles = [
              "Batter",
              "Bowler",
              "All-rounder",
              "Wicket-keeper",
            ];

            if (
              !allowedRoles.includes(
                normalizedRole
              )
            ) {
              console.log(
                `⚠️ Skipped ${player.name} - invalid role: ${player.role}`
              );

              skippedCount++;

              continue;
            }

            /* =========================================
               CHECK EXISTING PLAYER

               Name + Team prevents duplicates while
               allowing the same player name in another
               team.
            ========================================= */

            const existingPlayer =
              await Player.findOne({
                name:
                  player.name.trim(),

                team:
                  team._id,
              });

            const playerToSave = {
              name:
                player.name.trim(),

              team:
                team._id,

              role:
                normalizedRole,

              battingStyle:
                player.batting || "",

              bowlingStyle:
                player.bowling || "",

              speciality:
                player.speciality || "",

              nationality: "",

              photo: "",
            };

            if (existingPlayer) {
              /* =======================================
                 UPDATE EXISTING
              ======================================= */

              existingPlayer.name =
                playerToSave.name;

              existingPlayer.team =
                playerToSave.team;

              existingPlayer.role =
                playerToSave.role;

              existingPlayer.battingStyle =
                playerToSave.battingStyle;

              existingPlayer.bowlingStyle =
                playerToSave.bowlingStyle;

              existingPlayer.speciality =
                playerToSave.speciality;

              await existingPlayer.save();

              updatedCount++;

              console.log(
                `↻ Updated: ${player.name}`
              );
            } else {
              /* =======================================
                 INSERT NEW
              ======================================= */

              await Player.create(
                playerToSave
              );

              insertedCount++;

              console.log(
                `✓ Added: ${player.name}`
              );
            }
          } catch (playerError) {
            console.log(
              `❌ Failed: ${player.name}`
            );

            console.log(
              playerError.message
            );

            skippedCount++;
          }
        }
      }
    }

    /* =================================================
       FINAL COUNT
    ================================================= */

    const totalPlayers =
      await Player.countDocuments();

    console.log("");
    console.log(
      "=========================================="
    );

    console.log(
      "PLAYER SEED COMPLETED"
    );

    console.log(
      "=========================================="
    );

    console.log(
      `New players added : ${insertedCount}`
    );

    console.log(
      `Players updated   : ${updatedCount}`
    );

    console.log(
      `Players skipped   : ${skippedCount}`
    );

    console.log(
      `Total in MongoDB  : ${totalPlayers}`
    );

    console.log(
      "=========================================="
    );

    await mongoose.disconnect();

    console.log(
      "MongoDB connection closed."
    );

    process.exit(0);
  } catch (error) {
    console.error("");
    console.error(
      "=========================================="
    );

    console.error(
      "PLAYER SEED FAILED"
    );

    console.error(
      "=========================================="
    );

    console.error(
      error.message
    );

    try {
      await mongoose.disconnect();
    } catch (disconnectError) {
      // Ignore disconnect errors
    }

    process.exit(1);
  }
};

/* =====================================================
   RUN
===================================================== */

seedPlayers();