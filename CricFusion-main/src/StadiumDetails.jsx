import React, { useState } from "react";
import SeatSelection from "./SeatSelection.jsx";
import "./StadiumDetails.css";

/* =====================================================
   STADIUM DATA
===================================================== */

const stadiumData = {
  /* =====================================================
     WANKHEDE
  ===================================================== */

  "Wankhede Stadium": {
    image: "/src/assets/stadiums/wankhede.jpg",
    address:
      "D Road, Churchgate, Mumbai, Maharashtra 400020, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Batting-friendly",
    pitchDescription:
      "Generally known for good batting conditions, with good pace and bounce. Fast bowlers may get some early assistance.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
    ],
    stands: [
      {
        name: "Sachin Tendulkar Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "Sunil Gavaskar Stand",
        type: "Regular Stand",
        price: 3000,
      },
      {
        name: "Garware Club House",
        type: "Premium / Hospitality",
        price: 6000,
      },
      {
        name: "Grand Stand",
        type: "Premium Stand",
        price: 5000,
      },
    ],
  },

  /* =====================================================
     M. CHINNASWAMY
  ===================================================== */

  "M. Chinnaswamy Stadium": {
    image: "/src/assets/stadiums/chinnaswamy.jpg",
    address:
      "Cubbon Road, Bengaluru, Karnataka 560001, India",
    parking:
      "Parking arrangements may vary depending on the match and event.",
    pitch: "Batting-friendly",
    pitchDescription:
      "Known for high-scoring matches and generally favorable conditions for stroke-making. The short boundaries can make it a challenging venue for bowlers.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Indoor Training Facility",
      "Health Club & Gym",
    ],
    stands: [
      {
        name: "P1 Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "P2 Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "Grand Terrace",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Corporate / Hospitality",
        type: "Hospitality",
        price: 6500,
      },
    ],
  },

  /* =====================================================
     MA CHIDAMBARAM
  ===================================================== */

  "MA Chidambaram Stadium": {
    image: "/src/assets/stadiums/chidambaram.jpg",
    address:
      "Chepauk, Chennai, Tamil Nadu, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Spin-friendly",
    pitchDescription:
      "The historic Chepauk ground can assist spin bowling as the match progresses. Batters need to adapt to changing conditions.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "A Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "B Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "C Stand",
        type: "Regular Stand",
        price: 2200,
      },
      {
        name: "D Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "E Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "F Stand",
        type: "Regular Stand",
        price: 2800,
      },
      {
        name: "Anna Pavilion",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "VIP Enclosure",
        type: "Hospitality",
        price: 8500,
      },
    ],
  },

  /* =====================================================
     ARUN JAITLEY
  ===================================================== */

  "Arun Jaitley Stadium": {
    image: "/src/assets/stadiums/arun-jaitley.jpg",
    address:
      "Bahadur Shah Zafar Marg, New Delhi, Delhi, India",
    parking:
      "Parking arrangements depend on match-day and event instructions.",
    pitch: "Spin-friendly",
    pitchDescription:
      "The surface can assist spin bowling, particularly as the match progresses. Batters need to adapt to the slower conditions.",
    facilities: [
      "Wheelchair Access",
      "Food & Catering",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "North Central Stand",
        type: "Regular Stand",
        price: 2200,
      },
      {
        name: "North West Stand",
        type: "Regular Stand",
        price: 2200,
      },
      {
        name: "North East Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "West Stand",
        type: "Premium Stand",
        price: 3000,
      },
      {
        name: "New Club House",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Old Club House",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "VIP Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     EDEN GARDENS
  ===================================================== */

  "Eden Gardens": {
    image: "/src/assets/stadiums/eden-gardens.jpg",
    address:
      "BBD Bagh, Kolkata, West Bengal, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Batting-friendly",
    pitchDescription:
      "One of India's most iconic cricket venues, generally capable of providing good batting conditions while offering opportunities for bowlers as the game develops.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "Block B",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "Block C",
        type: "Regular Stand",
        price: 2200,
      },
      {
        name: "Block D",
        type: "Regular Stand",
        price: 2400,
      },
      {
        name: "Block G",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "Block J",
        type: "Premium Stand",
        price: 3000,
      },
      {
        name: "Block K",
        type: "Premium Stand",
        price: 3000,
      },
      {
        name: "Club House Gallery",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8500,
      },
    ],
  },

  /* =====================================================
     NARENDRA MODI
  ===================================================== */

  "Narendra Modi Stadium": {
    image: "/src/assets/stadiums/narendra-modi.jpg",
    address:
      "Motera, Ahmedabad, Gujarat, India",
    parking:
      "Match-day parking arrangements depend on the event traffic plan.",
    pitch: "Balanced",
    pitchDescription:
      "Pitch conditions can vary depending on the surface prepared for the match.",
    facilities: [
      "Wheelchair Access",
      "Food Courts",
      "Corporate Boxes",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2200,
      },
      {
        name: "West Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "North Stand",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "South Stand",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Upper East Gallery",
        type: "Premium Stand",
        price: 4500,
      },
      {
        name: "Upper West Gallery",
        type: "Premium Stand",
        price: 4500,
      },
      {
        name: "Premium Pavilion",
        type: "Premium Stand",
        price: 6000,
      },
      {
        name: "Presidential Box",
        type: "Hospitality",
        price: 10000,
      },
    ],
  },

  /* =====================================================
     RAJIV GANDHI
  ===================================================== */

  "Rajiv Gandhi International Stadium": {
    image: "/src/assets/stadiums/rajiv-gandhi.jpg",
    address:
      "Uppal, Hyderabad, Telangana, India",
    parking:
      "Parking arrangements depend on the individual match and event.",
    pitch: "Balanced",
    pitchDescription:
      "Generally provides a reasonable contest between bat and ball, with conditions changing during the match.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2500,
      },
      {
        name: "West Stand",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Pavilion",
        type: "Premium Stand",
        price: 4500,
      },
      {
        name: "Terrace Gallery",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Premium Gallery",
        type: "Premium Stand",
        price: 5500,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     EKANA
  ===================================================== */

  "BRSABVE Cricket Stadium": {
    image: "/src/assets/stadiums/ekana.jpg",
    address:
      "Ekana Sports City, Lucknow, Uttar Pradesh, India",
    parking:
      "Parking arrangements depend on the individual match and event.",
    pitch: "Bowling-friendly",
    pitchDescription:
      "The surface can provide assistance to bowlers and may become slower as the match progresses.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2200,
      },
      {
        name: "West Stand",
        type: "Premium Stand",
        price: 3000,
      },
      {
        name: "Terrace Stand",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Club House",
        type: "Premium Stand",
        price: 4500,
      },
      {
        name: "Premium Gallery",
        type: "Premium Stand",
        price: 5500,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     MAHARAJA YADAVINDRA SINGH
  ===================================================== */

  "Maharaja Yadavindra Singh International Cricket Stadium": {
    image:
      "/src/assets/stadiums/maharaja-yadavindra-singh.jpg",
    address:
      "Mullanpur, New Chandigarh, Punjab, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Balanced",
    pitchDescription:
      "A modern cricket venue with conditions that can provide a balanced contest between batters and bowlers.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "West Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "Pavilion",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Premium Gallery",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Terrace",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     SAWAI MANSINGH
  ===================================================== */

  "Sawai Mansingh Stadium": {
    image:
      "/src/assets/stadiums/sawai-mansingh.jpg",
    address:
      "Bajaj Nagar, Jaipur, Rajasthan, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Balanced",
    pitchDescription:
      "The venue can offer a balanced contest between bat and ball, with conditions depending on the match-day surface.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "West Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "Pavilion",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Terrace Gallery",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Premium Gallery",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     HPCA DHARAMSHALA
     WPL VENUE
  ===================================================== */

  "Himachal Pradesh Cricket Association Stadium": {
    image:
      "/src/assets/stadiums/dharamshala.jpg",
    address:
      "Dharamshala, Kangra, Himachal Pradesh, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Bowling-friendly",
    pitchDescription:
      "The Dharamshala venue can offer pace and bounce to fast bowlers, while conditions can vary depending on the surface and weather.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "West Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "Pavilion",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Hill View Gallery",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Premium Terrace",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     BARSAPARA GUWAHATI
     WPL VENUE
  ===================================================== */

  "Barsapara Cricket Stadium": {
    image:
      "/src/assets/stadiums/barsapara.jpg",
    address:
      "Barsapara, Guwahati, Assam, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Balanced",
    pitchDescription:
      "The venue generally provides a good balance between batting and bowling, with conditions influenced by the pitch prepared for the match.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "West Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "Pavilion",
        type: "Premium Stand",
        price: 4000,
      },
      {
        name: "Gallery",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Premium Gallery",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },

  /* =====================================================
     SHAHEED VEER NARAYAN SINGH
  ===================================================== */

  "Shaheed Veer Narayan Singh International Cricket Stadium": {
    image:
      "/src/assets/stadiums/shaheed.jpg",
    address:
      "Naya Raipur, Chhattisgarh, India",
    parking:
      "Match-day parking arrangements may vary according to event instructions.",
    pitch: "Balanced",
    pitchDescription:
      "A large modern venue offering a balanced viewing experience, with match conditions depending on the prepared surface.",
    facilities: [
      "Wheelchair Access",
      "Food & Beverages",
      "Team Store",
      "Match-day Parking",
    ],
    stands: [
      {
        name: "East Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "West Stand",
        type: "Regular Stand",
        price: 1800,
      },
      {
        name: "North Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "South Stand",
        type: "Regular Stand",
        price: 2000,
      },
      {
        name: "VIP Pavilion",
        type: "Premium / Hospitality",
        price: 4500,
      },
      {
        name: "Premium Gallery",
        type: "Premium Stand",
        price: 5000,
      },
      {
        name: "Terrace",
        type: "Premium Stand",
        price: 3500,
      },
      {
        name: "Corporate Box",
        type: "Hospitality",
        price: 8000,
      },
    ],
  },
};

/* =====================================================
   MAPPLS 3D IMMERSIVE STADIUM VIEWS
===================================================== */

const stadium3DViews = {
  "Wankhede Stadium":
    "https://embed.mappls.com/immersive/e856cd?placeDetails=true&castShadow=false&rotate=true",

  "M. Chinnaswamy Stadium":
    "https://embed.mappls.com/immersive/527t5s?placeDetails=true&castShadow=false&rotate=true",

  "MA Chidambaram Stadium":
    "https://embed.mappls.com/immersive/5f8ta1?placeDetails=true&castShadow=false&rotate=true",

  "Arun Jaitley Stadium":
    "https://embed.mappls.com/immersive/5ce166?placeDetails=true&castShadow=false&rotate=true",

  "Eden Gardens":
    "https://embed.mappls.com/immersive/1fd4c4?placeDetails=true&castShadow=false&rotate=true",

  "Narendra Modi Stadium":
    "https://embed.mappls.com/immersive/12d1ce?placeDetails=true&castShadow=false&rotate=true",

  "Rajiv Gandhi International Stadium":
    "https://embed.mappls.com/immersive/518as8?placeDetails=true&castShadow=false&rotate=true",

  "BRSABVE Cricket Stadium":
    "https://embed.mappls.com/immersive/e3bfwd?placeDetails=true&castShadow=false&rotate=true",

  "Maharaja Yadavindra Singh International Cricket Stadium":
    "https://embed.mappls.com/immersive/s07hna?placeDetails=true&castShadow=false&rotate=true",

  "Sawai Mansingh Stadium":
    "https://embed.mappls.com/immersive/3c24ad?placeDetails=true&castShadow=false&rotate=true",

  "Himachal Pradesh Cricket Association Stadium":
    "https://embed.mappls.com/immersive/bcfsab?placeDetails=true&castShadow=false&rotate=true",

  "Barsapara Cricket Stadium":
    null,

  "Shaheed Veer Narayan Singh International Cricket Stadium":
    null,
};

/* =====================================================
   GET STADIUM NAME
===================================================== */

function getStadiumName(stadium) {
  if (!stadium) {
    return "";
  }

  if (typeof stadium === "string") {
    return stadium;
  }

  const combined = `
    ${stadium.name || ""}
    ${stadium.stadium || ""}
    ${stadium.address || ""}
    ${stadium.image || ""}
  `.toLowerCase();

  if (
    combined.includes("chinnaswamy") ||
    combined.includes("cubbon road") ||
    combined.includes("bengaluru")
  ) {
    return "M. Chinnaswamy Stadium";
  }

  if (
    combined.includes("wankhede") ||
    combined.includes("mumbai")
  ) {
    return "Wankhede Stadium";
  }

  if (
    combined.includes("chidambaram") ||
    combined.includes("chepauk") ||
    combined.includes("chennai")
  ) {
    return "MA Chidambaram Stadium";
  }

  if (
    combined.includes("rajiv gandhi") ||
    combined.includes("rajiv-gandhi") ||
    combined.includes("hyderabad")
  ) {
    return "Rajiv Gandhi International Stadium";
  }

  if (
    combined.includes("arun jaitley") ||
    combined.includes("arun-jaitley") ||
    combined.includes("new delhi")
  ) {
    return "Arun Jaitley Stadium";
  }

  if (
    combined.includes("narendra modi") ||
    combined.includes("narendra-modi") ||
    combined.includes("ahmedabad")
  ) {
    return "Narendra Modi Stadium";
  }

  if (
    combined.includes("eden gardens") ||
    combined.includes("eden-gardens") ||
    combined.includes("kolkata")
  ) {
    return "Eden Gardens";
  }

  if (
    combined.includes("brsabve") ||
    combined.includes("ekana") ||
    combined.includes("lucknow")
  ) {
    return "BRSABVE Cricket Stadium";
  }

  if (
    combined.includes("maharaja yadavindra") ||
    combined.includes("mullanpur") ||
    combined.includes("new chandigarh") ||
    combined.includes("maharaja-yadavindra-singh")
  ) {
    return "Maharaja Yadavindra Singh International Cricket Stadium";
  }

  if (
    combined.includes("sawai mansingh") ||
    combined.includes("sawai-mansingh") ||
    combined.includes("jaipur")
  ) {
    return "Sawai Mansingh Stadium";
  }

  if (
    combined.includes(
      "himachal pradesh cricket association"
    ) ||
    combined.includes("hpca") ||
    combined.includes("dharamshala") ||
    combined.includes("dharamsala")
  ) {
    return "Himachal Pradesh Cricket Association Stadium";
  }

  if (
    combined.includes("barsapara") ||
    combined.includes("guwahati")
  ) {
    return "Barsapara Cricket Stadium";
  }

  if (
    combined.includes("shaheed veer narayan singh") ||
    combined.includes("raipur") ||
    combined.includes("naya raipur") ||
    combined.includes("shaheed")
  ) {
    return "Shaheed Veer Narayan Singh International Cricket Stadium";
  }

  return (
    stadium.name ||
    stadium.stadium ||
    "Stadium"
  );
}

/* =====================================================
   COMPONENT
===================================================== */

function StadiumDetails({
  stadium,
  match,
  onBack,
  onContinue,
  onSeatSelectionComplete,
}) {
  const [selectedStand, setSelectedStand] =
    useState(null);

  /* ===================================================
     NO STADIUM
  =================================================== */

  if (!stadium) {
    return (
      <div className="stadium-details-page">

        <button
          type="button"
          className="stadium-back-btn"
          onClick={onBack}
        >
          ← Back to Matches
        </button>

        <div className="stadium-details-container">

          <section className="stadium-info-section">

            <h2>
              No Stadium Selected
            </h2>

            <p>
              Please select a match first.
            </p>

          </section>

        </div>
      </div>
    );
  }

  const selectedStadium =
    getStadiumName(stadium);

  const stadiumKey =
    selectedStadium.toLowerCase();

  let details = null;

  /* ===================================================
     STADIUM MATCHING
  =================================================== */

  if (
    stadiumKey.includes("chinnaswamy") ||
    stadiumKey.includes("bengaluru")
  ) {
    details =
      stadiumData[
        "M. Chinnaswamy Stadium"
      ];
  } else if (
    stadiumKey.includes("wankhede")
  ) {
    details =
      stadiumData["Wankhede Stadium"];
  } else if (
    stadiumKey.includes("chidambaram") ||
    stadiumKey.includes("chepauk")
  ) {
    details =
      stadiumData[
        "MA Chidambaram Stadium"
      ];
  } else if (
    stadiumKey.includes("rajiv gandhi")
  ) {
    details =
      stadiumData[
        "Rajiv Gandhi International Stadium"
      ];
  } else if (
    stadiumKey.includes("arun jaitley")
  ) {
    details =
      stadiumData[
        "Arun Jaitley Stadium"
      ];
  } else if (
    stadiumKey.includes("narendra modi")
  ) {
    details =
      stadiumData[
        "Narendra Modi Stadium"
      ];
  } else if (
    stadiumKey.includes("eden gardens")
  ) {
    details =
      stadiumData["Eden Gardens"];
  } else if (
    stadiumKey.includes("brsabve") ||
    stadiumKey.includes("ekana")
  ) {
    details =
      stadiumData[
        "BRSABVE Cricket Stadium"
      ];
  } else if (
    stadiumKey.includes(
      "maharaja yadavindra"
    )
  ) {
    details =
      stadiumData[
        "Maharaja Yadavindra Singh International Cricket Stadium"
      ];
  } else if (
    stadiumKey.includes("sawai mansingh")
  ) {
    details =
      stadiumData[
        "Sawai Mansingh Stadium"
      ];
  } else if (
    stadiumKey.includes(
      "himachal pradesh cricket association"
    ) ||
    stadiumKey.includes("dharamshala")
  ) {
    details =
      stadiumData[
        "Himachal Pradesh Cricket Association Stadium"
      ];
  } else if (
    stadiumKey.includes("barsapara") ||
    stadiumKey.includes("guwahati")
  ) {
    details =
      stadiumData[
        "Barsapara Cricket Stadium"
      ];
  } else if (
    stadiumKey.includes(
      "shaheed veer narayan singh"
    ) ||
    stadiumKey.includes("raipur")
  ) {
    details =
      stadiumData[
        "Shaheed Veer Narayan Singh International Cricket Stadium"
      ];
  }

  /* ===================================================
     NOT FOUND
  =================================================== */

  if (!details) {
    return (
      <div className="stadium-details-page">

        <button
          type="button"
          className="stadium-back-btn"
          onClick={onBack}
        >
          ← Back to Matches
        </button>

        <div className="stadium-details-container">

          <section className="stadium-info-section">

            <h2>
              {selectedStadium}
            </h2>

            <p>
              Stadium information is not available yet.
            </p>

          </section>

        </div>
      </div>
    );
  }

  /* ===================================================
     OPEN SEAT SELECTION
  =================================================== */

  if (selectedStand) {
    return (
      <SeatSelection
        stadium={{
          ...details,
          name: selectedStadium,
        }}
        match={match}
        stand={selectedStand}
        onBack={() =>
          setSelectedStand(null)
        }
        onContinue={(seatData) => {
          if (onSeatSelectionComplete) {
            onSeatSelectionComplete({
              ...seatData,
              originalStadium: stadium,
              stadiumId:
                stadium?._id ||
                stadium?.id ||
                null,
              match:
                seatData?.match ||
                match,
            });
          } else {
            alert(
              "Parking connection is not available."
            );
          }
        }}
      />
    );
  }

  /* ===================================================
     PAGE
  =================================================== */

  return (
    <div className="stadium-details-page">

      <button
        type="button"
        className="stadium-back-btn"
        onClick={onBack}
      >
        ← Back to Matches
      </button>

      {/* =================================================
          HERO
      ================================================= */}

      <section className="stadium-hero">

        <img
          src={details.image}
          alt={selectedStadium}
          className="stadium-hero-image"
        />

        <div className="stadium-hero-overlay">

          <p>
            STADIUM DETAILS
          </p>

          <h1>
            {selectedStadium}
          </h1>

        </div>

      </section>

      <div className="stadium-details-container">

        {/* =================================================
            ADDRESS
        ================================================= */}

        <section className="stadium-info-section">

          <h2>
            Stadium Address
          </h2>

          <p className="stadium-address">
            {details.address}
          </p>

        </section>

        {/* =================================================
            FACILITIES
        ================================================= */}

        <section className="stadium-info-section">

          <h2>
            Available Facilities
          </h2>

          <div className="facilities-grid">

            {details.facilities.map(
              (facility, index) => (
                <div
                  className="facility-item"
                  key={index}
                >
                  <p>
                    {facility}
                  </p>
                </div>
              )
            )}

          </div>

        </section>

        {/* =================================================
            PARKING
        ================================================= */}

        <section className="stadium-info-section">

          <h2>
            Parking
          </h2>

          <p>
            {details.parking}
          </p>

        </section>

        {/* =================================================
            PITCH
        ================================================= */}

        <section className="stadium-info-section">

          <h2>
            Pitch Information
          </h2>

          <div className="pitch-card">

            <h3>
              {details.pitch}
            </h3>

            <p>
              {details.pitchDescription}
            </p>

          </div>

        </section>

        {/* =================================================
            3D STADIUM VIEW
        ================================================= */}

        {stadium3DViews[selectedStadium] && (
          <section className="stadium-info-section">

            <h2>
              Explore {selectedStadium} in 3D
            </h2>

            <p className="stadium-3d-description">
              Explore the stadium with an interactive 3D view.
            </p>

            <div className="stadium-3d-container">

              <iframe
                src={stadium3DViews[selectedStadium]}
                width="100%"
                height="500"
                style={{
                  border: "none",
                  borderRadius: "16px",
                }}
                allowFullScreen
                title={`${selectedStadium} 3D View`}
              />

            </div>

          </section>
        )}

        {/* =================================================
            CONTINUE TO SEAT SELECTION

            Stands & Lounges section removed.
            The first internal stand is used only so
            the existing SeatSelection component keeps
            working without changing its functionality.
        ================================================= */}

        <section className="stadium-info-section">

          <button
            type="button"
            className="stadium-book-btn"
            onClick={() => {

              if (
                details.stands &&
                details.stands.length > 0
              ) {
                setSelectedStand(
                  details.stands[0]
                );
              }

            }}
          >
            Continue to Seat Selection →
          </button>

          

        </section>

      </div>

    </div>
  );
}

export default StadiumDetails;