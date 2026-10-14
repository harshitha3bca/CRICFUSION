
import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import "./SeatSelection.css";

const API_URL = "http://localhost:5000/api";

/* =====================================================
   STADIUM NAME
===================================================== */

function getStadiumName(stadium) {
  if (!stadium) {
    return "Stadium";
  }

  if (typeof stadium === "string") {
    const value = stadium.toLowerCase();

    if (value.includes("wankhede")) {
      return "Wankhede Stadium";
    }

    if (
      value.includes("chinnaswamy") ||
      value.includes("bengaluru") ||
      value.includes("bangalore")
    ) {
      return "M. Chinnaswamy Stadium";
    }

    if (
      value.includes("chidambaram") ||
      value.includes("chepauk")
    ) {
      return "MA Chidambaram Stadium";
    }

    if (
      value.includes("arun jaitley") ||
      value.includes("delhi")
    ) {
      return "Arun Jaitley Stadium";
    }

    if (value.includes("eden gardens")) {
      return "Eden Gardens";
    }

    if (value.includes("narendra modi")) {
      return "Narendra Modi Stadium";
    }

    if (
      value.includes("rajiv gandhi") ||
      value.includes("hyderabad")
    ) {
      return "Rajiv Gandhi International Cricket Stadium";
    }

    if (
      value.includes("ekana") ||
      value.includes("lucknow")
    ) {
      return "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium";
    }

    if (
      value.includes("maharaja") ||
      value.includes("yadavindra") ||
      value.includes("mullanpur")
    ) {
      return "Maharaja Yadavindra Singh International Cricket Stadium";
    }

    if (
      value.includes("sawai") ||
      value.includes("mansingh") ||
      value.includes("jaipur")
    ) {
      return "Sawai Mansingh Stadium";
    }

    if (
      value.includes("himachal") ||
      value.includes("hpca") ||
      value.includes("dharamshala")
    ) {
      return "Himachal Pradesh Cricket Association Stadium";
    }

    if (
      value.includes("barsapara") ||
      value.includes("guwahati")
    ) {
      return "Barsapara Cricket Stadium";
    }

    if (
      value.includes("shaheed") ||
      value.includes("veer narayan") ||
      value.includes("raipur")
    ) {
      return "Shaheed Veer Narayan Singh International Cricket Stadium";
    }

    return stadium;
  }

  return (
    stadium.name ||
    stadium.stadium ||
    "Stadium"
  );
}

/* =====================================================
   SECTION TYPE
===================================================== */

function getSectionType(name) {
  const value =
    String(name || "").toLowerCase();

  if (
    value.includes("lounge") ||
    value.includes("corporate") ||
    value.includes("vip") ||
    value.includes("box") ||
    value.includes("club") ||
    value.includes("hospitality")
  ) {
    return "HOSPITALITY";
  }

  if (
    value.includes("pavilion") ||
    value.includes("gallery") ||
    value.includes("terrace") ||
    value.includes("premium")
  ) {
    return "PREMIUM";
  }

  return "STAND";
}
/* =====================================================
   STADIUM GATE DATA
   Illustrative positions for all 13 stadiums.
===================================================== */

const STADIUM_GATE_DATA = {
  "Wankhede Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 34 },
    { label: "Gate 3", x: 79, y: 91 },
    { label: "Gate 4", x: 7, y: 63 },
  ],

  "M. Chinnaswamy Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 38 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 38 },
  ],

  "MA Chidambaram Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 45 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 45 },
  ],

  "Arun Jaitley Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 40 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 40 },
  ],

  "Eden Gardens": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Narendra Modi Stadium": [
    { label: "Gate 7", x: 50, y: 5, main: true },
    { label: "Gate 1", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 5", x: 6, y: 35 },
  ],

  "Rajiv Gandhi International Cricket Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Maharaja Yadavindra Singh International Cricket Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Sawai Mansingh Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Himachal Pradesh Cricket Association Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Barsapara Cricket Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],

  "Shaheed Veer Narayan Singh International Cricket Stadium": [
    { label: "Gate 1", x: 50, y: 5, main: true },
    { label: "Gate 2", x: 94, y: 35 },
    { label: "Gate 3", x: 50, y: 95 },
    { label: "Gate 4", x: 6, y: 35 },
  ],
};

function getStadiumGates(stadiumName) {
  return (
    STADIUM_GATE_DATA[stadiumName] || [
      { label: "Gate 1", x: 50, y: 5, main: true },
      { label: "Gate 2", x: 94, y: 35 },
      { label: "Gate 3", x: 50, y: 95 },
      { label: "Gate 4", x: 6, y: 35 },
    ]
  );
}
/* =====================================================
   SECTION CLASS
===================================================== */

function getSectionClass(name) {
  const type = getSectionType(name);

  if (type === "HOSPITALITY") {
    return "hospitality";
  }

  if (type === "PREMIUM") {
    return "premium";
  }

  return "regular";
}

/* =====================================================
   SMART SEAT RECOMMENDATION
===================================================== */

/*
   The recommendation system is dynamic.

   It does NOT contain 13 separate stadium layouts.

   It analyzes the actual MongoDB seats belonging to
   whichever stadium/match the user has opened.
*/

function getRecommendationScore(
  seat,
  preference,
  availableSeats
) {
  const sectionName =
    String(
      seat?.section || ""
    ).toLowerCase();

  const sectionType =
    getSectionType(
      seat?.section
    );

  const price =
    Number(
      seat?.price || 0
    );

  const prices =
    availableSeats
      .map((item) =>
        Number(
          item?.price || 0
        )
      )
      .filter(
        (value) =>
          value > 0
      );

  const lowestPrice =
    prices.length > 0
      ? Math.min(...prices)
      : price;

  const highestPrice =
    prices.length > 0
      ? Math.max(...prices)
      : price;

  const priceRange =
    Math.max(
      highestPrice -
        lowestPrice,
      1
    );

  /*
     Convert price into a normalized
     value between 0 and 1.

     Lower price = closer to 0
     Higher price = closer to 1
  */

  const priceLevel =
    (price -
      lowestPrice) /
    priceRange;

  let score = 0;

  /* =================================================
     BEST VIEW
  ================================================= */

  if (
    preference ===
    "best-view"
  ) {
    if (
      sectionType ===
      "PREMIUM"
    ) {
      score += 55;
    }

    if (
      sectionType ===
      "HOSPITALITY"
    ) {
      score += 50;
    }

    if (
      sectionName.includes(
        "main"
      ) ||
      sectionName.includes(
        "central"
      ) ||
      sectionName.includes(
        "middle"
      ) ||
      sectionName.includes(
        "front"
      )
    ) {
      score += 20;
    }

    score +=
      20 *
      (1 -
        Math.abs(
          priceLevel -
            0.65
        ));
  }

  /* =================================================
     BUDGET FRIENDLY
  ================================================= */

  else if (
    preference ===
    "budget"
  ) {
    score +=
      75 *
      (1 -
        priceLevel);

    if (
      sectionType ===
      "STAND"
    ) {
      score += 20;
    }

    if (
      sectionType ===
      "HOSPITALITY"
    ) {
      score -= 25;
    }
  }

  /* =================================================
     CLOSEST TO PITCH
  ================================================= */

  else if (
    preference ===
    "close-pitch"
  ) {
    if (
      sectionName.includes(
        "front"
      )
    ) {
      score += 45;
    }

    if (
      sectionName.includes(
        "ground"
      )
    ) {
      score += 40;
    }

    if (
      sectionName.includes(
        "lower"
      )
    ) {
      score += 35;
    }

    if (
      sectionName.includes(
        "first"
      )
    ) {
      score += 30;
    }

    if (
      sectionType ===
      "PREMIUM"
    ) {
      score += 35;
    }

    if (
      sectionType ===
      "HOSPITALITY"
    ) {
      score += 30;
    }

    score +=
      25 *
      priceLevel;
  }

  /* =================================================
     PREMIUM EXPERIENCE
  ================================================= */

  else if (
    preference ===
    "premium"
  ) {
    if (
      sectionType ===
      "HOSPITALITY"
    ) {
      score += 80;
    }

    if (
      sectionType ===
      "PREMIUM"
    ) {
      score += 65;
    }

    if (
      sectionName.includes(
        "vip"
      ) ||
      sectionName.includes(
        "lounge"
      ) ||
      sectionName.includes(
        "corporate"
      ) ||
      sectionName.includes(
        "box"
      ) ||
      sectionName.includes(
        "club"
      )
    ) {
      score += 30;
    }

    score +=
      25 *
      priceLevel;
  }

  /* =================================================
     FAMILY / GROUP
  ================================================= */

  else if (
    preference ===
    "family"
  ) {
    if (
      sectionType ===
      "STAND"
    ) {
      score += 55;
    }

    if (
      sectionType ===
      "PREMIUM"
    ) {
      score += 25;
    }

    if (
      sectionType ===
      "HOSPITALITY"
    ) {
      score += 10;
    }

    if (
      sectionName.includes(
        "family"
      )
    ) {
      score += 45;
    }

    if (
      sectionName.includes(
        "stand"
      )
    ) {
      score += 10;
    }

    score +=
      20 *
      (1 -
        Math.abs(
          priceLevel -
            0.45
        ));
  }

  /* =================================================
     GENERAL FALLBACK
  ================================================= */

  else {
    score += 50;

    if (
      sectionType ===
      "STAND"
    ) {
      score += 15;
    }
  }

  /*
     Small deterministic bonus based on
     seat number.

     This avoids random recommendations.
  */

  const seatNumber =
    String(
      seat?.seatNumber ||
        ""
    );

  const numericSeat =
    parseInt(
      seatNumber.replace(
        /\D/g,
        ""
      ),
      10
    );

  if (
    !Number.isNaN(
      numericSeat
    )
  ) {
    const lastDigit =
      numericSeat % 10;

    if (
      lastDigit >= 3 &&
      lastDigit <= 7
    ) {
      score += 5;
    }
  }

  return score;
}

/* =====================================================
   FIND SMART RECOMMENDED SEATS
===================================================== */

function findSmartRecommendedSeats(
  availableSeats,
  preference,
  seatCount
) {
  if (
    !Array.isArray(
      availableSeats
    ) ||
    availableSeats.length === 0
  ) {
    return [];
  }

  const safeCount =
    Math.max(
      1,
      Math.min(
        Number(seatCount) || 1,
        availableSeats.length
      )
    );

  /*
     First calculate a score for
     every available seat.
  */

  const scoredSeats =
    availableSeats.map(
      (seat) => ({
        seat,

        score:
          getRecommendationScore(
            seat,
            preference,
            availableSeats
          ),
      })
    );

  /*
     Group by section.

     This allows the system to prefer
     seats together rather than picking
     random seats from different stands.
  */

  const sectionGroups =
    new Map();

  scoredSeats.forEach(
    (item) => {
      const section =
        String(
          item?.seat?.section ||
            "General"
        ).trim();

      if (
        !sectionGroups.has(
          section
        )
      ) {
        sectionGroups.set(
          section,
          []
        );
      }

      sectionGroups
        .get(section)
        .push(item);
    }
  );

  /*
     Sort each section by score first,
     then by seat number.
  */

  sectionGroups.forEach(
    (items) => {
      items.sort(
        (a, b) => {
          if (
            b.score !==
            a.score
          ) {
            return (
              b.score -
              a.score
            );
          }

          return String(
            a.seat?.seatNumber ||
              ""
          ).localeCompare(
            String(
              b.seat?.seatNumber ||
                ""
            ),
            undefined,
            {
              numeric: true,
            }
          );
        }
      );
    }
  );

  /*
     Find the strongest section
     containing enough seats.
  */

  let bestGroup =
    null;

  sectionGroups.forEach(
    (items) => {
      if (
        items.length <
        safeCount
      ) {
        return;
      }

      if (
        !bestGroup
      ) {
        bestGroup =
          items;

        return;
      }

      const currentAverage =
        items
          .slice(
            0,
            safeCount
          )
          .reduce(
            (
              total,
              item
            ) =>
              total +
              item.score,
            0
          ) /
        safeCount;

      const bestAverage =
        bestGroup
          .slice(
            0,
            safeCount
          )
          .reduce(
            (
              total,
              item
            ) =>
              total +
              item.score,
            0
          ) /
        safeCount;

      if (
        currentAverage >
        bestAverage
      ) {
        bestGroup =
          items;
      }
    }
  );

  /*
     If a single section does not contain
     enough seats, fall back to the
     highest scoring seats overall.
  */

  if (
    bestGroup &&
    bestGroup.length >=
      safeCount
  ) {
    return bestGroup
      .slice(
        0,
        safeCount
      )
      .map(
        (item) =>
          item.seat
      );
  }

  return scoredSeats
    .sort(
      (a, b) =>
        b.score -
        a.score
    )
    .slice(
      0,
      safeCount
    )
    .map(
      (item) =>
        item.seat
    );
}

/* =====================================================
   MAIN COMPONENT
===================================================== */

function SeatSelection({
  stadium,
  match,
  bookingData,
  onBack,
  onContinue,
}) {
  const stadiumName =
    getStadiumName(
      stadium
    );

  const matchId =
    match?._id ||
    match?.id ||
    match?.matchId ||
    null;

  const team1 =
    match?.team1 ||
    match?.teamA?.name ||
    "Team A";

  const team2 =
    match?.team2 ||
    match?.teamB?.name ||
    "Team B";

  const matchName =
    `${team1} vs ${team2}`;

  const stadiumCapacity =
    Number(
      stadium?.capacity || 0
    );

  /* =====================================================
     STATE
  ===================================================== */

  const [dbSeats, setDbSeats] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [selectedSeats, setSelectedSeats] =
    useState([]);

  const [activeSection, setActiveSection] =
    useState(null);

  const [lockingSeatId, setLockingSeatId] =
    useState(null);

  const [lockedUntil, setLockedUntil] =
    useState(null);

  const [error, setError] =
    useState("");

  /* =====================================================
     SMART RECOMMENDATION STATE
  ===================================================== */

  const [
    recommendationPreference,
    setRecommendationPreference,
  ] = useState("best-view");

  const [
    recommendationSeatCount,
    setRecommendationSeatCount,
  ] = useState(2);

  const [
    recommendedSeats,
    setRecommendedSeats,
  ] = useState([]);

  const [
    recommendationMessage,
    setRecommendationMessage,
  ] = useState("");

  const [
    recommendationLoading,
    setRecommendationLoading,
  ] = useState(false);

  /* =====================================================
     STORAGE KEY
  ===================================================== */

  const seatSelectionStorageKey =
    `cricfusion_selected_seats_${String(
      matchId || "unknown"
    )}`;

  /* =====================================================
     DATABASE SEAT ID
  ===================================================== */

  const getSeatId = (seat) =>
    seat?._id ||
    seat?.id ||
    seat?.seatId ||
    null;

  /* =====================================================
     SEAT STATUS
  ===================================================== */

  const getStatus = (seat) => {
    const value =
      String(
        seat?.status ||
          "available"
      )
        .trim()
        .toLowerCase();

    if (
      value === "booked" ||
      value === "occupied" ||
      value === "reserved"
    ) {
      return "booked";
    }

    if (
      value === "locked"
    ) {
      return "locked";
    }

    return "available";
  };

  /* =====================================================
     LOAD SEATS
  ===================================================== */

  useEffect(() => {
    let cancelled = false;

    const loadSeats = async () => {
      if (!matchId) {
        setError(
          "Match information is missing."
        );

        setLoading(false);

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response =
          await fetch(
            `${API_URL}/seats/match/${matchId}`
          );

        const data =
          await response.json();

        
console.log("MONGODB SEATS:", data);

console.log(
  "SEAT SECTION NAMES:",
  [...new Set(
    (data?.seats || []).map(
      (seat) => seat.section || "General"
    )
  )]
);

console.log(
  "FIRST 3 SEATS:",
  (data?.seats || []).slice(0, 3)
);


        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to load seats."
          );
        }

        const seats =
          Array.isArray(
            data?.seats
          )
            ? data.seats
            : [];

        if (cancelled) {
          return;
        }

        setDbSeats(
          seats
        );

        /* =================================================
           RESTORE SELECTION
        ================================================= */

        try {
          const saved =
            JSON.parse(
              sessionStorage.getItem(
                seatSelectionStorageKey
              ) || "null"
            );

          const stateSeats =
            Array.isArray(
              bookingData?.seats
            )
              ? bookingData.seats
              : [];

          const savedSeats =
            Array.isArray(
              saved?.seats
            )
              ? saved.seats
              : [];

          const sourceSeats =
            stateSeats.length > 0
              ? stateSeats
              : savedSeats;

          const restoredSeats =
            sourceSeats
              .map(
                (savedSeat) => {
                  const savedId =
                    getSeatId(
                      savedSeat
                    );

                  if (!savedId) {
                    return null;
                  }

                  const currentSeat =
                    seats.find(
                      (item) =>
                        String(
                          getSeatId(
                            item
                          )
                        ) ===
                        String(
                          savedId
                        )
                    );

                  if (
                    !currentSeat
                  ) {
                    return null;
                  }

                  const currentStatus =
                    getStatus(
                      currentSeat
                    );

                  if (
                    currentStatus ===
                    "booked"
                  ) {
                    return null;
                  }

                  return {
                    ...currentSeat,

                    section:
                      savedSeat?.section ||
                      currentSeat?.section ||
                      "General",

                    price:
                      Number(
                        savedSeat?.price ??
                          currentSeat?.price ??
                          0
                      ),

                    status:
                      savedSeat?.status ||
                      currentSeat?.status ||
                      "available",
                  };
                }
              )
              .filter(Boolean);

          if (
            restoredSeats.length >
            0
          ) {
            setSelectedSeats(
              restoredSeats
            );

            const restoredLockedUntil =
              bookingData?.lockedUntil ||
              saved?.lockedUntil ||
              null;

            setLockedUntil(
              restoredLockedUntil
            );

            sessionStorage.setItem(
              seatSelectionStorageKey,
              JSON.stringify({
                seats:
                  restoredSeats,

                lockedUntil:
                  restoredLockedUntil,
              })
            );
          }
        } catch (
          restoreError
        ) {
          console.error(
            "Seat restore error:",
            restoreError
          );
        }
      } catch (err) {
        if (cancelled) {
          return;
        }

        console.error(
          "Seat loading error:",
          err
        );

        setError(
          err?.message ||
            "Unable to load seats."
        );

        setDbSeats([]);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadSeats();

    return () => {
      cancelled = true;
    };
  }, [matchId]);

  /* =====================================================
     SORT DATABASE SEATS
  ===================================================== */

  const sortedDbSeats =
    useMemo(() => {
      return [
        ...dbSeats,
      ].sort(
        (a, b) => {
          const aName =
            String(
              a?.seatNumber ||
                ""
            );

          const bName =
            String(
              b?.seatNumber ||
                ""
            );

          return aName.localeCompare(
            bName,
            undefined,
            {
              numeric: true,
            }
          );
        }
      );
    }, [
      dbSeats,
    ]);

  /* =====================================================
     AVAILABLE SEATS FOR RECOMMENDATION
  ===================================================== */

  const availableRecommendationSeats =
    useMemo(() => {
      return sortedDbSeats.filter(
        (seat) =>
          getStatus(seat) ===
          "available"
      );
    }, [
      sortedDbSeats,
    ]);

  /* =====================================================
     CREATE SECTIONS FROM MONGODB
  ===================================================== */

  const sections =
    useMemo(() => {
      const sectionMap =
        new Map();

      sortedDbSeats.forEach(
        (seat) => {
          const sectionName =
            String(
              seat?.section ||
                "General"
            ).trim();

          if (
            !sectionMap.has(
              sectionName
            )
          ) {
            sectionMap.set(
              sectionName,
              {
                name:
                  sectionName,

                price:
                  Number(
                    seat?.price ||
                      0
                  ),

                type:
                  getSectionType(
                    sectionName
                  ),

                className:
                  getSectionClass(
                    sectionName
                  ),
              }
            );
          }
        }
      );

      const sectionArray =
        Array.from(
          sectionMap.values()
        );

      const totalSections =
        sectionArray.length;

      return sectionArray.map(
        (
          section,
          index
        ) => {
          let angle =
            -90;

          if (
            totalSections >
            0
          ) {
            angle =
              -90 +
              (360 /
                totalSections) *
                index;
          }

          return {
            ...section,

            index,

            angle,
          };
        }
      );
    }, [
      sortedDbSeats,
    ]);

  /* =====================================================
     GROUP SEATS BY SECTION
  ===================================================== */

  const seatsBySection =
    useMemo(() => {
      const result =
        {};

      sections.forEach(
        (section) => {
          result[
            section.name
          ] = [];
        }
      );

      sortedDbSeats.forEach(
        (seat) => {
          const sectionName =
            String(
              seat?.section ||
                "General"
            ).trim();

          if (
            !result[
              sectionName
            ]
          ) {
            result[
              sectionName
            ] = [];
          }

          result[
            sectionName
          ].push(seat);
        }
      );

      return result;
    }, [
      sections,
      sortedDbSeats,
    ]);

  /* =====================================================
     CHECK SELECTED
  ===================================================== */

  const checkSelected = (
    seat
  ) => {
    const id =
      getSeatId(
        seat
      );

    return selectedSeats.some(
      (item) =>
        String(
          getSeatId(
            item
          )
        ) ===
        String(id)
    );
  };

  /* =====================================================
     OPEN SECTION
  ===================================================== */

  const openSection = (
    section
  ) => {
    setActiveSection(
      section
    );

    setError("");
  };

  /* =====================================================
     SMART RECOMMENDATION
  ===================================================== */

  const handleSmartRecommendation =
    () => {
      if (
        availableRecommendationSeats.length ===
        0
      ) {
        setRecommendedSeats([]);

        setRecommendationMessage(
          "No available seats are currently left for recommendation."
        );

        return;
      }

      const requestedCount =
        Math.max(
          1,
          Math.min(
            Number(
              recommendationSeatCount
            ) || 1,
            10
          )
        );

      setRecommendationLoading(
        true
      );

      setRecommendationMessage("");

      setTimeout(() => {
        const recommendations =
          findSmartRecommendedSeats(
            availableRecommendationSeats,
            recommendationPreference,
            requestedCount
          );

        setRecommendedSeats(
          recommendations
        );

        if (
          recommendations.length ===
          0
        ) {
          setRecommendationMessage(
            "We could not find suitable seats right now."
          );
        } else {
          const firstSection =
            recommendations[0]
              ?.section ||
            "recommended section";

          setRecommendationMessage(
            `${recommendations.length} seat${
              recommendations.length === 1
                ? ""
                : "s"
            } recommended in ${firstSection}.`
          );
        }

        setRecommendationLoading(
          false
        );
      }, 350);
    };

  /* =====================================================
     ACCEPT RECOMMENDATION
  ===================================================== */

  const handleAcceptRecommendation =
    () => {
      if (
        recommendedSeats.length ===
        0
      ) {
        return;
      }

      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        alert(
          "Please login before selecting seats."
        );

        return;
      }

      const availableIds =
        new Set(
          availableRecommendationSeats.map(
            (seat) =>
              String(
                getSeatId(
                  seat
                )
              )
          )
        );

      setSelectedSeats(
        (previousSeats) => {
          const nextSeats =
            [
              ...previousSeats,
            ];

          recommendedSeats.forEach(
            (recommendedSeat) => {
              const id =
                String(
                  getSeatId(
                    recommendedSeat
                  )
                );

              if (
                !id ||
                !availableIds.has(
                  id
                )
              ) {
                return;
              }

              const exists =
                nextSeats.some(
                  (item) =>
                    String(
                      getSeatId(
                        item
                      )
                    ) ===
                    id
                );

              if (
                !exists
              ) {
                nextSeats.push({
                  ...recommendedSeat,

                  section:
                    recommendedSeat?.section ||
                    "General",

                  price:
                    Number(
                      recommendedSeat?.price ||
                        0
                    ),

                  status:
                    "available",
                });
              }
            }
          );

          return nextSeats;
        }
      );

      try {
        const currentSaved =
          JSON.parse(
            sessionStorage.getItem(
              seatSelectionStorageKey
            ) || "null"
          );

        const existingSavedSeats =
          Array.isArray(
            currentSaved?.seats
          )
            ? currentSaved.seats
            : [];

        const mergedSeats =
          [
            ...existingSavedSeats,
          ];

        recommendedSeats.forEach(
          (recommendedSeat) => {
            const id =
              String(
                getSeatId(
                  recommendedSeat
                )
              );

            const exists =
              mergedSeats.some(
                (item) =>
                  String(
                    getSeatId(
                      item
                    )
                  ) ===
                  id
              );

            if (
              !exists
            ) {
              mergedSeats.push({
                ...recommendedSeat,

                section:
                  recommendedSeat?.section ||
                  "General",

                price:
                  Number(
                    recommendedSeat?.price ||
                      0
                  ),

                status:
                  "available",
              });
            }
          }
        );

        sessionStorage.setItem(
          seatSelectionStorageKey,
          JSON.stringify({
            seats:
              mergedSeats,

            lockedUntil:
              lockedUntil ||
              null,
          })
        );
      } catch (
        storageError
      ) {
        console.error(
          "Unable to save recommended seats:",
          storageError
        );
      }

      const recommendationSection =
        recommendedSeats[0]
          ?.section;

      if (
        recommendationSection
      ) {
        const matchingSection =
          sections.find(
            (section) =>
              String(
                section.name
              ).toLowerCase() ===
              String(
                recommendationSection
              ).toLowerCase()
          );

        if (
          matchingSection
        ) {
          setActiveSection(
            matchingSection
          );
        }
      }

      setRecommendationMessage(
        "Smart recommendation added to your selected seats."
      );

      setRecommendedSeats(
        []
      );
    };

  /* =====================================================
     HANDLE SEAT CLICK
  ===================================================== */

  const handleSeatClick =
    async (
      seat,
      section
    ) => {
      if (!seat) {
        return;
      }

      const seatId =
        getSeatId(
          seat
        );

      if (!seatId) {
        alert(
          "This seat does not have a database ID."
        );

        return;
      }

      /* =================================================
         CHECK WHETHER ALREADY SELECTED
      ================================================= */

      const alreadySelected =
        selectedSeats.some(
          (item) =>
            String(
              getSeatId(
                item
              )
            ) ===
            String(
              seatId
            )
        );

      /* =================================================
         SECOND CLICK
         DESELECT SEAT
      ================================================= */

      if (
        alreadySelected
      ) {
        const token =
          localStorage.getItem(
            "token"
          );

        const currentSeat =
          dbSeats.find(
            (item) =>
              String(
                getSeatId(
                  item
                )
              ) ===
              String(
                seatId
              )
          );

        const currentStatus =
          getStatus(
            currentSeat ||
              seat
          );

        if (
          token &&
          currentStatus ===
            "locked"
        ) {
          try {
            const response =
              await fetch(
                `${API_URL}/seats/release`,
                {
                  method:
                    "POST",

                  headers: {
                    "Content-Type":
                      "application/json",

                    Authorization:
                      `Bearer ${token}`,
                  },

                  body:
                    JSON.stringify({
                      seatIds: [
                        seatId,
                      ],
                    }),
                }
              );

            if (
              !response.ok
            ) {
              console.warn(
                "Seat release request failed."
              );
            }
          } catch (
            err
          ) {
            console.error(
              "Seat release error:",
              err
            );
          }

          setDbSeats(
            (previous) =>
              previous.map(
                (item) =>
                  String(
                    getSeatId(
                      item
                    )
                  ) ===
                  String(
                    seatId
                  )
                    ? {
                        ...item,

                        status:
                          "available",

                        lockedBy:
                          null,

                        lockedUntil:
                          null,
                      }
                    : item
              )
          );
        }

        setSelectedSeats(
          (previous) =>
            previous.filter(
              (item) =>
                String(
                  getSeatId(
                    item
                  )
                ) !==
                String(
                  seatId
                )
            )
        );

        setError("");

        return;
      }

      /* =================================================
         BOOKED / LOCKED BY OTHER USER
      ================================================= */

      const status =
        getStatus(
          seat
        );

      if (
        status !==
        "available"
      ) {
        return;
      }

      /* =================================================
         LOGIN CHECK
      ================================================= */

      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        alert(
          "Please login before selecting a seat."
        );

        return;
      }

      /* =================================================
         SELECT SEAT LOCALLY
      ================================================= */

      const actualPrice =
        Number(
          seat?.price ||
            0
        );

      const selectedSeat =
        {
          ...seat,

          section:
            section.name,

          price:
            actualPrice,

          status:
            "available",
        };

      setSelectedSeats(
        (previousSeats) => {
          const alreadyExists =
            previousSeats.some(
              (item) =>
                String(
                  getSeatId(
                    item
                  )
                ) ===
                String(
                  seatId
                )
            );

          if (
            alreadyExists
          ) {
            return previousSeats;
          }

          return [
            ...previousSeats,
            selectedSeat,
          ];
        }
      );

      try {
        const currentSaved =
          JSON.parse(
            sessionStorage.getItem(
              seatSelectionStorageKey
            ) || "null"
          );

        const existingSavedSeats =
          Array.isArray(
            currentSaved?.seats
          )
            ? currentSaved.seats
            : [];

        const alreadySaved =
          existingSavedSeats.some(
            (item) =>
              String(
                getSeatId(
                  item
                )
              ) ===
              String(
                seatId
              )
          );

        if (
          !alreadySaved
        ) {
          sessionStorage.setItem(
            seatSelectionStorageKey,
            JSON.stringify({
              seats: [
                ...existingSavedSeats,
                selectedSeat,
              ],

              lockedUntil:
                lockedUntil ||
                null,
            })
          );
        }
      } catch (
        storageError
      ) {
        console.error(
          "Unable to save seat selection:",
          storageError
        );
      }

      setError("");
    };

  /* =====================================================
     SAVE SELECTION
  ===================================================== */

  useEffect(() => {
    if (!matchId) {
      return;
    }

    try {
      if (
        selectedSeats.length ===
        0
      ) {
        return;
      }

      sessionStorage.setItem(
        seatSelectionStorageKey,
        JSON.stringify({
          seats:
            selectedSeats,

          lockedUntil:
            lockedUntil ||
            null,
        })
      );
    } catch (
      storageError
    ) {
      console.error(
        "Unable to save seat selection:",
        storageError
      );
    }
  }, [
    matchId,
    selectedSeats,
    lockedUntil,
  ]);

  /* =====================================================
     TOTAL PRICE
  ===================================================== */

  const totalPrice =
    selectedSeats.reduce(
      (
        total,
        seat
      ) =>
        total +
        Number(
          seat?.price ||
            0
        ),
      0
    );

  /* =====================================================
     LIMITED SEAT
  ===================================================== */

  const isLimitedSeat = (
    seat,
    index = 0
  ) => {
    if (!seat) {
      return false;
    }

    const status =
      getStatus(
        seat
      );

    if (
      status !==
      "available"
    ) {
      return false;
    }

    return (
      index % 5 ===
      0
    );
  };

  /* =====================================================
     RENDER INDIVIDUAL SEAT
  ===================================================== */

  const renderSeat = (
    seat,
    section,
    seatIndex = 0
  ) => {
    if (!seat) {
      return null;
    }

    const status =
      getStatus(
        seat
      );

    const selected =
      checkSelected(
        seat
      );

    const limited =
      isLimitedSeat(
        seat,
        seatIndex
      );

    let className =
      "individual-seat available";

    if (
      selected
    ) {
      className =
        "individual-seat selected";
    } else if (
      status ===
      "booked"
    ) {
      className =
        "individual-seat booked";
    } else if (
      status ===
      "locked"
    ) {
      className =
        "individual-seat locked";
    } else if (
      limited
    ) {
      className =
        "individual-seat limited";
    } else if (
      section.type ===
      "PREMIUM"
    ) {
      className =
        "individual-seat premium";
    }

    const disabled =
      lockingSeatId !==
        null ||
      (
        status !==
          "available" &&
        !selected
      );

    return (
      <button
        key={String(
          getSeatId(
            seat
          )
        )}
        type="button"
        className={`${className} ${section.className}`}
        disabled={
          disabled
        }
        onClick={() =>
          handleSeatClick(
            seat,
            section
          )
        }
        title={`${section.name} • ${
          seat?.seatNumber ||
          "Seat"
        } • ₹${Number(
          seat?.price ||
            0
        ).toLocaleString(
          "en-IN"
        )} • ${
          selected
            ? "Selected"
            : status
        }`}
      >
        {status ===
        "booked"
          ? "×"
          : seat?.seatNumber}
      </button>
    );
  };

  /* =====================================================
     CONTINUE TO PARKING
  ===================================================== */

  const handleContinue =
    async () => {
      if (
        selectedSeats.length ===
        0
      ) {
        alert(
          "Please select at least one seat."
        );

        return;
      }

      if (!matchId) {
        alert(
          "Match information is missing."
        );

        return;
      }

      const token =
        localStorage.getItem(
          "token"
        );

      if (!token) {
        alert(
          "Please login before continuing."
        );

        return;
      }

      const seatIds =
        selectedSeats
          .map(
            getSeatId
          )
          .filter(
            Boolean
          );

      if (
        seatIds.length !==
        selectedSeats.length
      ) {
        alert(
          "One or more selected seats are missing their database ID."
        );

        return;
      }

      try {
        setLockingSeatId(
          "continue"
        );

        setError("");

        const response =
          await fetch(
            `${API_URL}/seats/lock`,
            {
              method:
                "POST",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body:
                JSON.stringify({
                  seatIds,
                }),
            }
          );

        const data =
          await response.json();

        if (
          !response.ok
        ) {
          throw new Error(
            data?.message ||
              "One or more selected seats are no longer available."
          );
        }

        const lockedSeats =
          Array.isArray(
            data?.seats
          ) &&
          data.seats.length >
            0
            ? data.seats
            : selectedSeats.map(
                (seat) => ({
                  ...seat,

                  status:
                    "locked",
                })
              );

        const lockedSeatMap =
          new Map(
            lockedSeats.map(
              (seat) => [
                String(
                  getSeatId(
                    seat
                  )
                ),

                seat,
              ]
            )
          );

        const finalSelectedSeats =
          selectedSeats.map(
            (seat) => {
              const lockedSeat =
                lockedSeatMap.get(
                  String(
                    getSeatId(
                      seat
                    )
                  )
                );

              return {
                ...(
                  lockedSeat ||
                  seat
                ),

                section:
                  seat?.section ||
                  lockedSeat?.section ||
                  "General",

                price:
                  Number(
                    seat?.price ??
                      lockedSeat?.price ??
                      0
                  ),

                status:
                  "locked",
              };
            }
          );

        setDbSeats(
          (previous) =>
            previous.map(
              (seat) => {
                const lockedSeat =
                  lockedSeatMap.get(
                    String(
                      getSeatId(
                        seat
                      )
                    )
                  );

                return lockedSeat
                  ? {
                      ...seat,

                      ...lockedSeat,

                      status:
                        "locked",
                    }
                  : seat;
              }
            )
        );

        const finalLockedUntil =
          data?.lockedUntil ||
          null;

        setSelectedSeats(
          finalSelectedSeats
        );

        setLockedUntil(
          finalLockedUntil
        );

        try {
          sessionStorage.setItem(
            seatSelectionStorageKey,
            JSON.stringify({
              seats:
                finalSelectedSeats,

              lockedUntil:
                finalLockedUntil,
            })
          );
        } catch (
          storageError
        ) {
          console.error(
            "Unable to save locked seat selection:",
            storageError
          );
        }

        if (
          typeof onContinue ===
          "function"
        ) {
          onContinue({
            stadium,

            stadiumId:
              stadium?._id ||
              stadium?.id ||
              null,

            stadiumName,

            match,

            matchId,

            seats:
              finalSelectedSeats,

            seatIds,

            seatTotal:
              totalPrice,

            total:
              totalPrice,

            lockedUntil:
              finalLockedUntil,
          });
        }
      } catch (
        err
      ) {
        console.error(
          "Seat lock error:",
          err
        );

        setError(
          err?.message ||
            "Unable to lock the selected seats."
        );
      } finally {
        setLockingSeatId(
          null
        );
      }
    };

  /* =====================================================
     BACK
  ===================================================== */

  const handleBack =
    async () => {
      const token =
        localStorage.getItem(
          "token"
        );

      const selectedLockedSeatIds =
        selectedSeats
          .filter(
            (
              selectedSeat
            ) => {
              const currentSeat =
                dbSeats.find(
                  (item) =>
                    String(
                      getSeatId(
                        item
                      )
                    ) ===
                    String(
                      getSeatId(
                        selectedSeat
                      )
                    )
                );

              return (
                getStatus(
                  currentSeat
                ) ===
                "locked"
              );
            }
          )
          .map(
            getSeatId
          )
          .filter(
            Boolean
          );

      if (
        token &&
        selectedLockedSeatIds.length >
          0
      ) {
        try {
          await fetch(
            `${API_URL}/seats/release`,
            {
              method:
                "POST",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body:
                JSON.stringify({
                  seatIds:
                    selectedLockedSeatIds,
                }),
            }
          );
        } catch (
          err
        ) {
          console.error(
            "Seat release error:",
            err
          );
        }
      }

      try {
        sessionStorage.removeItem(
          seatSelectionStorageKey
        );
      } catch (
        storageError
      ) {
        console.error(
          "Unable to clear seat selection:",
          storageError
        );
      }

      setSelectedSeats(
        []
      );

      setLockedUntil(
        null
      );

      setActiveSection(
        null
      );

      if (
        typeof onBack ===
        "function"
      ) {
        onBack();
      }
    };

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <div className="seat-page">

        <header className="seat-header">

          <button
            type="button"
            className="seat-back-btn"
            onClick={
              handleBack
            }
          >
            ← Back
          </button>

          <div>

            <p className="seat-small-title">
              SELECT YOUR SEATS
            </p>

            <h1>
              Loading Seats...
            </h1>

            <p className="seat-match-name">
              {matchName}
            </p>

          </div>

        </header>

        <div className="seat-message">

          <h2>
            Loading seats...
          </h2>

          <p>
            Getting live seat availability
            from MongoDB.
          </p>

        </div>

      </div>
    );
  }

  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <div className="seat-page">

      {/* =================================================
          HEADER
      ================================================= */}

      <header className="seat-header">

        <button
          type="button"
          className="seat-back-btn"
          onClick={
            handleBack
          }
        >
          ← Back
        </button>

        <div>

          <p className="seat-small-title">
            SELECT YOUR SEATS
          </p>

          <h1>
            {stadiumName}
          </h1>

          <p className="seat-match-name">
            {matchName}
          </p>

        </div>

      </header>

      {/* =================================================
          STADIUM INFORMATION
      ================================================= */}

      <div className="stadium-info-bar">

        <div>

          <span>
            STADIUM CAPACITY
          </span>

          <strong>
            {stadiumCapacity
              ? stadiumCapacity.toLocaleString(
                  "en-IN"
                )
              : "—"}
          </strong>

        </div>

        <div>

          <span>
            AVAILABLE SEATS
          </span>

          <strong>
            {
              dbSeats.filter(
                (seat) =>
                  getStatus(
                    seat
                  ) ===
                  "available"
              ).length
            }
          </strong>

        </div>

        <div>

          <span>
            STANDS
          </span>

          <strong>
            {sections.length}
          </strong>

        </div>

      </div>

      {/* =================================================
          LEGEND
      ================================================= */}

      <div className="seat-legend">

        <div>
          <span className="legend-dot available" />
          Available
        </div>

        <div>
          <span className="legend-dot limited" />
          Limited
        </div>

        <div>
          <span className="legend-dot premium" />
          Premium
        </div>

        <div>
          <span className="legend-dot booked" />
          Booked
        </div>

        <div>
          <span className="legend-dot selected" />
          Selected
        </div>

      </div>

      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <div
          style={{
            width: "86%",

            maxWidth:
              "1100px",

            margin:
              "0 auto 15px",

            padding:
              "12px 16px",

            borderRadius:
              "10px",

            background:
              "#fff1f2",

            color:
              "#b91c1c",

            border:
              "1px solid #fecdd3",

            textAlign:
              "center",

            fontWeight:
              "700",

            fontSize:
              "13px",
          }}
        >
          {error}
        </div>
      )}

      {/* =================================================
          NO SEATS
      ================================================= */}

      {!error &&
        dbSeats.length ===
          0 && (
          <div className="seat-message">

            <h2>
              No seats found
            </h2>

            <p>
              No seat inventory is currently
              available for this match.
            </p>

          </div>
        )}

      {/* =================================================
          MAIN LAYOUT
      ================================================= */}

      <div className="seat-layout">

        {/* =================================================
            STADIUM MAP
        ================================================= */}

        <section className="stadium-map-card">

          <div className="stadium-map">

            <div className="stadium-outer">

              <div className="stadium-lights" />

              <div className="stadium-seating-ring" />

              {/* FIELD */}

              <div className="field-wrapper">

                <div className="outfield">

                  <div className="boundary-line" />

                  <div className="pitch">

                    <div className="pitch-strip">

                      <div className="crease crease-top" />

                      <div className="crease crease-bottom" />

                      <div className="pitch-middle-line" />

                    </div>

                  </div>

                </div>

              </div>

              {/* ALL MONGODB STANDS */}

              {sections.map(
                (section) => (
                  <StadiumSection
                    key={
                      section.name
                    }

                    section={
                      section
                    }

                    angle={
                      section.angle
                    }

                    active={
                      activeSection?.name ===
                      section.name
                    }

                    totalSections={
                      sections.length
                    }

                    onClick={() =>
                      openSection(
                        section
                      )
                    }
                  />
                )
              )}

            </div>
{/* STADIUM ENTRY GATES */}
<StadiumGateMarkers stadiumName={stadiumName} />
          </div>

          <div className="stadium-map-note">
            Click any stand, pavilion,
            gallery or lounge to open
            its seats.
          </div>

        </section>

        {/* =================================================
            RIGHT SIDEBAR
        ================================================= */}

        <aside className="seat-sidebar">

          {/* =================================================
              SMART SEAT RECOMMENDATION
          ================================================= */}

          <div className="smart-seat-card">

            <div className="smart-seat-heading">

              <div>

                <span className="smart-seat-label">
                  CRICFUSION SMART
                </span>

                <h2>
                  🧠 Smart Seat Recommendation
                </h2>

              </div>

              <span className="smart-seat-badge">
                SMART
              </span>

            </div>

            <p className="smart-seat-description">
              Tell us what kind of experience
              you want and CricFusion will find
              suitable available seats for you.
            </p>

            {/* PREFERENCE */}

            <div className="smart-seat-field">

              <label>
                Your preference
              </label>

              <select
                value={
                  recommendationPreference
                }
                onChange={(event) =>
                  setRecommendationPreference(
                    event.target.value
                  )
                }
              >

                <option value="best-view">
                  ⭐ Best View
                </option>

                <option value="budget">
                  💰 Budget Friendly
                </option>

                <option value="close-pitch">
                  🏏 Closest to Pitch
                </option>

                <option value="premium">
                  👑 Premium Experience
                </option>

                <option value="family">
                  👨‍👩‍👧 Family / Group
                </option>

              </select>

            </div>

            {/* NUMBER OF SEATS */}

            <div className="smart-seat-field">

              <label>
                Number of seats
              </label>

              <select
                value={
                  recommendationSeatCount
                }
                onChange={(event) =>
                  setRecommendationSeatCount(
                    Number(
                      event.target.value
                    )
                  )
                }
              >

                {[
                  1,
                  2,
                  3,
                  4,
                  5,
                  6,
                  7,
                  8,
                  9,
                  10,
                ].map(
                  (number) => (
                    <option
                      key={
                        number
                      }
                      value={
                        number
                      }
                    >
                      {number} seat{
                        number ===
                        1
                          ? ""
                          : "s"
                      }
                    </option>
                  )
                )}

              </select>

            </div>

            {/* FIND BUTTON */}

            <button
              type="button"
              className="smart-recommend-btn"
              onClick={
                handleSmartRecommendation
              }
              disabled={
                recommendationLoading ||
                availableRecommendationSeats.length ===
                  0
              }
            >

              {recommendationLoading
                ? "🔎 Finding Best Seats..."
                : "✨ Find My Best Seats"}

            </button>

            {/* MESSAGE */}

            {recommendationMessage && (
              <div className="smart-recommendation-message">
                {recommendationMessage}
              </div>
            )}

            {/* RECOMMENDED SEATS */}

            {recommendedSeats.length >
              0 && (
              <div className="recommendation-result">

                <div className="recommendation-result-title">
                  Recommended for you
                </div>

                <div className="recommended-seat-list">

                  {recommendedSeats.map(
                    (seat) => (
                      <div
                        className="recommended-seat-item"
                        key={String(
                          getSeatId(
                            seat
                          )
                        )}
                      >

                        <div>

                          <strong>
                            {seat.seatNumber}
                          </strong>

                          <span>
                            {seat.section}
                          </span>

                        </div>

                        <strong>
                          ₹
                          {Number(
                            seat.price ||
                              0
                          ).toLocaleString(
                            "en-IN"
                          )}
                        </strong>

                      </div>
                    )
                  )}

                </div>

                <button
                  type="button"
                  className="accept-recommendation-btn"
                  onClick={
                    handleAcceptRecommendation
                  }
                >
                  ✓ Add Recommended Seats
                </button>

              </div>
            )}

          </div>

          {/* =================================================
              SECTION SEAT CARD
          ================================================= */}

          {activeSection && (
            <div className="section-seat-card">

              <div className="section-card-header">

                <div>

                  <span>
                    {activeSection.type}
                  </span>

                  <h2>
                    {activeSection.name}
                  </h2>

                </div>

                <strong>
                  ₹
                  {Number(
                    activeSection.price
                  ).toLocaleString(
                    "en-IN"
                  )}
                </strong>

              </div>

              <button
                type="button"
                className="close-section"
                onClick={() =>
                  setActiveSection(
                    null
                  )
                }
              >
                ×
              </button>

              <div className="seat-grid">

                {(
                  seatsBySection[
                    activeSection.name
                  ] || []
                ).map(
                  (
                    seat,
                    index
                  ) =>
                    renderSeat(
                      seat,
                      activeSection,
                      index
                    )
                )}

              </div>

              {(
                seatsBySection[
                  activeSection.name
                ] || []
              ).length ===
                0 && (
                <p
                  style={{
                    textAlign:
                      "center",

                    padding:
                      "25px",
                  }}
                >
                  No seats available
                  for this stand.
                </p>
              )}

            </div>
          )}

          {/* =================================================
              SELECTED SEATS
          ================================================= */}

          <div className="selected-card">

            <h2>
              Selected Seats
            </h2>

            {selectedSeats.length ===
            0 ? (

              <p className="empty-selection">
                No seats selected yet.
              </p>

            ) : (

              <div className="selected-list">

                {selectedSeats.map(
                  (seat) => (

                    <div
                      className="selected-seat"
                      key={String(
                        getSeatId(
                          seat
                        )
                      )}
                    >

                      <div>

                        <strong>
                          {seat.seatNumber}
                        </strong>

                        <span>
                          {seat.section}
                        </span>

                      </div>

                      <strong>
                        ₹
                        {Number(
                          seat.price ||
                            0
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </strong>

                    </div>
                  )
                )}

              </div>

            )}

            {/* TOTAL */}

            <div className="total-row">

              <span>
                Total
              </span>

              <strong>
                ₹
                {totalPrice.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

            {/* NEXT */}

            <button
              type="button"
              className="continue-seat-btn"
              onClick={
                handleContinue
              }
              disabled={
                lockingSeatId !==
                  null ||
                selectedSeats.length ===
                  0
              }
            >

              {lockingSeatId !==
              null
                ? "Locking Seats..."
                : "Next →"}

            </button>

          </div>

        </aside>

      </div>

    </div>
  );
}

/* =====================================================
   STADIUM SECTION
===================================================== */

function StadiumSection({
  section,
  angle,
  active,
  onClick,
  totalSections,
}) {
  const radiusX =
    totalSections > 14
      ? 42
      : 39;

  const radiusY =
    totalSections > 14
      ? 39
      : 36;

  const radians =
    (angle * Math.PI) /
    180;

  const x =
    50 +
    radiusX *
      Math.cos(
        radians
      );

  const y =
    50 +
    radiusY *
      Math.sin(
        radians
      );

  return (
    <button
      type="button"

      className={`stadium-section ${
        section.className
      } ${
        active
          ? "section-active"
          : ""
      }`}

      style={{
        left: `${x}%`,
        top: `${y}%`,

        "--section-angle":
          `${angle}deg`,

        transform:
          totalSections > 14
            ? `translate(-50%, -50%) scale(0.88)`
            : "translate(-50%, -50%)",
      }}

      onClick={
        onClick
      }

      title={
        section.name
      }
    >

      <span className="section-inner">

        <span className="section-type">
          {section.type}
        </span>

        <strong>
          {section.name}
        </strong>

        <small>
          ₹
          {Number(
            section.price
          ).toLocaleString(
            "en-IN"
          )}
        </small>

      </span>

    </button>
  );
}
/* =====================================================
   STADIUM GATE MARKERS
===================================================== */

function StadiumGateMarkers({ stadiumName }) {
  const gates = getStadiumGates(stadiumName);

  return (
    <div
      className="stadium-gates"
      aria-label={`${stadiumName} entry gates`}
    >
      {gates.map((gate) => (
        <div
          key={`${stadiumName}-${gate.label}`}
          className={`stadium-gate-marker ${
            gate.main ? "main-gate-marker" : ""
          }`}
          style={{
            left: `${gate.x}%`,
            top: `${gate.y}%`,
          }}
          title={
            gate.main
              ? `${gate.label} — highlighted main entrance (illustrative)`
              : `${gate.label} (illustrative map position)`
          }
        >
          <span className="stadium-gate-dot" />

          <span className="stadium-gate-label">
            {gate.main ? `★ ${gate.label} MAIN` : gate.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default SeatSelection;