import React, { useEffect, useMemo, useState } from "react";
import "./Parking.css";

const API_URL = "http://localhost:5000/api";

function Parking({
  stadium,
  match,
  selectedSeats = [],
  bookingData = null,
  onBack,
  onContinue,
}) {
  /* =====================================================
     MATCH ID
  ===================================================== */

  const matchId =
    match?._id ||
    match?.id ||
    match?.matchId ||
    bookingData?.matchId ||
    bookingData?.match?._id ||
    bookingData?.match?.id ||
    null;

  /* =====================================================
     PARKING MODE
  ===================================================== */

  const rawParkingMode =
    match?.parkingMode ??
    bookingData?.parkingMode ??
    bookingData?.match?.parkingMode ??
    "unavailable";

  /*
   * Normalize all possible formats:
   *
   * prebooking
   * preBooking
   * pre-booking
   * pre_booking
   * designated
   * firstCome
   * firstcome
   * first-come
   * first_come
   * unavailable
   */

  const normalizedParkingMode = String(
    rawParkingMode
  )
    .trim()
    .toLowerCase()
    .replace(/[-_\s]/g, "");

  const parkingMode =
    normalizedParkingMode === "prebooking"
      ? "prebooking"
      : normalizedParkingMode === "designated"
      ? "designated"
      : normalizedParkingMode === "firstcome" ||
        normalizedParkingMode === "firstcomparking" ||
        normalizedParkingMode === "firstcomeparking"
      ? "firstcome"
      : "unavailable";

  /* =====================================================
     PARKING DEBUG
  ===================================================== */

  console.log("================================");
  console.log("PARKING DEBUG");
  console.log("MATCH OBJECT:", match);
  console.log("BOOKING DATA:", bookingData);
  console.log("MATCH ID:", matchId);
  console.log("RAW PARKING MODE:", rawParkingMode);
  console.log("NORMALIZED PARKING MODE:", normalizedParkingMode);
  console.log("FINAL PARKING MODE:", parkingMode);
  console.log("================================");

  /* =====================================================
     STADIUM ID
  ===================================================== */

  const stadiumId =
    stadium?._id ||
    stadium?.id ||
    stadium?.stadiumId ||
    bookingData?.stadiumId ||
    match?.stadium?._id ||
    match?.stadium?.id ||
    bookingData?.match?.stadium?._id ||
    bookingData?.match?.stadium?.id ||
    null;

  /* =====================================================
     STADIUM NAME
  ===================================================== */

  const stadiumName =
    stadium?.name ||
    stadium?.stadium ||
    bookingData?.stadiumName ||
    bookingData?.stadium?.name ||
    match?.stadium?.name ||
    "Stadium";

  /* =====================================================
     MATCH NAME
  ===================================================== */

  const teamA =
    match?.teamA?.name ||
    match?.team1 ||
    bookingData?.match?.teamA?.name ||
    bookingData?.match?.team1 ||
    "Team A";

  const teamB =
    match?.teamB?.name ||
    match?.team2 ||
    bookingData?.match?.teamB?.name ||
    bookingData?.match?.team2 ||
    "Team B";

  const matchName = `${teamA} vs ${teamB}`;

  /* =====================================================
     STATE
  ===================================================== */

  const [vehicleType, setVehicleType] =
    useState("car");

  const [parkingSlots, setParkingSlots] =
    useState([]);

  const [selectedSlot, setSelectedSlot] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [reserving, setReserving] =
    useState(false);

  const [error, setError] =
    useState("");

  /* =====================================================
     PARKING PAGE STAGE

     Stage 1:
     Stadium-specific parking information

     Stage 2:
     Parking slot selection (only for pre-booking)
  ===================================================== */

  const [parkingStage, setParkingStage] =
    useState("info");

  const [selectedParkingLot, setSelectedParkingLot] =
    useState(null);

  /* =====================================================
     SELECTED SEATS
  ===================================================== */

  const seats =
    Array.isArray(selectedSeats) &&
    selectedSeats.length > 0
      ? selectedSeats
      : Array.isArray(bookingData?.seats)
      ? bookingData.seats
      : [];

  /* =====================================================
     SEAT TOTAL
  ===================================================== */

  const calculatedSeatTotal =
    seats.reduce(
      (total, seat) =>
        total +
        Number(
          seat?.price ||
            seat?.amount ||
            seat?.seatPrice ||
            0
        ),
      0
    );

  const seatTotal =
    calculatedSeatTotal > 0
      ? calculatedSeatTotal
      : Number(
          bookingData?.seatTotal || 0
        );

  /* =====================================================
     PARKING PRICE
  ===================================================== */

  const parkingPrice =
    Number(
      selectedSlot?.price ||
        selectedSlot?.amount ||
        selectedSlot?.parkingPrice ||
        0
    );

  /* =====================================================
     TOTAL
  ===================================================== */

  const total =
    seatTotal + parkingPrice;

  /* =====================================================
     STADIUM PARKING INFORMATION
  ===================================================== */

  const getParkingInformation = () => {
    const name =
      String(stadiumName).toLowerCase();

    /* =================================================
       M. CHINNASWAMY STADIUM
    ================================================= */

    if (
      name.includes("chinnaswamy")
    ) {
      return {
        location:
          "Designated match-day parking facilities around central Bengaluru, including St. Joseph's Indian High School Ground, St. Joseph's European School Ground, Freedom Park MLCP, Garuda Mall, UB City and Shivajinagar TTMC.",

        instructions:
          "Do not park on restricted roads around the stadium. Follow the traffic police and stadium parking signs and use the designated parking facilities.",

        gate:
          "Use the spectator entry gate printed on your match ticket after parking.",

        note:
          "Match-day parking restrictions can be extensive around the stadium.",
      };
    }

    /* =================================================
       WANKHEDE STADIUM
    ================================================= */

    if (
      name.includes("wankhede")
    ) {
      return {
        location:
          "Use designated match-day parking facilities notified around the Wankhede Stadium precinct.",

        instructions:
          "Avoid unauthorised roadside parking around the stadium and follow Mumbai traffic police and event staff directions.",

        gate:
          "After parking, follow the spectator route to the gate printed on your ticket.",

        note:
          "Parking availability and access can change according to match-day traffic arrangements.",
      };
    }

    /* =================================================
       M.A. CHIDAMBARAM STADIUM
    ================================================= */

    if (
      name.includes("chidambaram") ||
      name.includes("m.a. chidambaram") ||
      name.includes("ma chidambaram")
    ) {
      return {
        location:
          "Use designated match-day parking areas and authorised parking facilities around the Chepauk stadium precinct.",

        instructions:
          "Follow Chennai traffic police, stadium security and event signage when approaching the venue.",

        gate:
          "Proceed to the spectator gate specified on your ticket.",

        note:
          "Roadside parking close to the stadium may be restricted during matches.",
      };
    }

    /* =================================================
       ARUN JAITLEY STADIUM
    ================================================= */

    if (
      name.includes("arun jaitley")
    ) {
      return {
        location:
          "Designated match-day parking and park-and-ride facilities include areas around Mata Sundari Road, Rajghat Power House Road and Velodrome Road.",

        instructions:
          "Parking immediately around the stadium may be restricted. Use authorised parking areas and follow Delhi Traffic Police directions.",

        gate:
          "After parking, use the spectator entry route corresponding to your ticket gate.",

        note:
          "Some designated zones may require authorised parking labels.",
      };
    }

    /* =================================================
       NARENDRA MODI STADIUM
    ================================================= */

    if (
      name.includes("narendra modi")
    ) {
      return {
        location:
          "Designated parking zones are arranged around the Narendra Modi Stadium complex for major match-day events.",

        instructions:
          "Follow event parking signs and authorised parking staff. Use the parking zone assigned for your vehicle type or ticket.",

        gate:
          "Follow the designated pedestrian route from the parking zone to the stadium entrance.",

        note:
          "Large matches may use controlled parking zones and advance parking arrangements.",
      };
    }

    /* =================================================
       EDEN GARDENS
    ================================================= */

    if (
      name.includes("eden gardens") ||
      name.includes("eden garden")
    ) {
      return {
        location:
          "Use authorised match-day parking facilities in the Eden Gardens and central Kolkata event area.",

        instructions:
          "Follow Kolkata Police and stadium traffic directions. Avoid unauthorised roadside parking around the venue.",

        gate:
          "Proceed from the designated parking area towards the spectator gate printed on your ticket.",

        note:
          "Parking arrangements can be modified for individual matches and major events.",
      };
    }

    /* =================================================
       RAJIV GANDHI INTERNATIONAL CRICKET STADIUM
    ================================================= */

    if (
      name.includes("rajiv gandhi") ||
      name.includes("hyderabad")
    ) {
      return {
        location:
          "Designated match-day parking areas are arranged around the Rajiv Gandhi International Cricket Stadium precinct.",

        instructions:
          "Follow venue parking signs and Hyderabad traffic police directions. Use authorised parking areas only.",

        gate:
          "Follow the pedestrian route from the parking area to your ticketed entrance gate.",

        note:
          "Parking arrangements may vary depending on the match and crowd-management plan.",
      };
    }

    /* =================================================
       EKANA / LUCKNOW
    ================================================= */

    if (
      name.includes("ekana") ||
      name.includes("atal bihari") ||
      name.includes("lucknow")
    ) {
      return {
        location:
          "Designated match-day parking areas are available around the Ekana Cricket Stadium event precinct.",

        instructions:
          "Follow authorised parking signs and event staff directions while approaching the stadium.",

        gate:
          "Walk from the designated parking area towards the spectator entrance shown on your ticket.",

        note:
          "Parking access can be controlled during high-attendance matches.",
      };
    }

    /* =================================================
       DHARAMSHALA / HPCA
    ================================================= */

    if (
      name.includes("dharamshala") ||
      name.includes("hpca")
    ) {
      return {
        location:
          "Designated parking facilities are arranged around the HPCA Cricket Stadium and nearby event areas.",

        instructions:
          "Follow local traffic and stadium staff directions. Use only authorised parking locations.",

        gate:
          "Follow the marked pedestrian route towards the stadium entrance.",

        note:
          "Parking arrangements can depend on local traffic and match-day crowd management.",
      };
    }

    /* =================================================
       BARSAPARA / GUWAHATI
    ================================================= */

    if (
      name.includes("barsapara") ||
      name.includes("aca stadium") ||
      name.includes("guwahati")
    ) {
      return {
        location:
          "Use designated match-day parking facilities around the ACA Stadium, Barsapara event precinct.",

        instructions:
          "Follow Assam Cricket Association and local traffic directions and use authorised parking areas.",

        gate:
          "Proceed from the parking area to the spectator gate specified on your ticket.",

        note:
          "Exact parking access may change for individual matches.",
      };
    }

    /* =================================================
       GREENFIELD
    ================================================= */

    if (
      name.includes("greenfield")
    ) {
      return {
        location:
          "Designated match-day parking facilities are arranged around Greenfield International Stadium.",

        instructions:
          "Use authorised parking areas and follow stadium security and local traffic directions.",

        gate:
          "Follow the marked pedestrian route towards the entrance on your ticket.",

        note:
          "Parking access is subject to match-day arrangements.",
      };
    }

    /* =================================================
       MAHARAJA YADAVINDRA SINGH / MULLANPUR
    ================================================= */

    if (
      name.includes("maharaja") ||
      name.includes("mullanpur") ||
      name.includes("yadavindra")
    ) {
      return {
        location:
          "Designated match-day parking areas are arranged around the Maharaja Yadavindra Singh International Cricket Stadium precinct.",

        instructions:
          "Follow stadium parking signage and authorised event staff directions.",

        gate:
          "Walk from the designated parking area towards your ticketed entrance.",

        note:
          "Exact parking areas may change depending on the event.",
      };
    }

    /* =================================================
       SHAHEED VEER NARAYAN SINGH / RAIPUR
    ================================================= */

    if (
      name.includes("shaheed veer narayan") ||
      name.includes("raipur")
    ) {
      return {
        location:
          "Designated match-day parking areas are arranged around the Shaheed Veer Narayan Singh International Cricket Stadium precinct.",

        instructions:
          "Use authorised parking areas and follow local traffic police and event staff directions.",

        gate:
          "Follow the designated pedestrian route from parking to your spectator gate.",

        note:
          "Parking areas can be changed for match-day traffic management.",
      };
    }

    /* =================================================
       DEFAULT
    ================================================= */

    return {
      location:
        "Designated match-day parking facilities around the stadium precinct.",

      instructions:
        "Please use authorised parking areas and follow stadium staff and local traffic authority directions.",

      gate:
        "Follow the pedestrian route towards the spectator gate printed on your ticket.",

      note:
        "Exact parking arrangements may change according to the match-day traffic and security plan.",
    };
  };

  /* =====================================================
     STADIUM PARKING GUIDE

     Match-day information based on the uploaded
     stadium parking reference.
  ===================================================== */

  const getStadiumParkingGuide = () => {
    const name =
      String(stadiumName).toLowerCase();

    const baseDisclaimer =
      "Parking availability, rates, traffic diversions and transit arrangements may change according to match-day traffic plans, stadium guidelines and security protocols.";

    if (name.includes("narendra modi")) {
      return {
        title:
          "NARENDRA MODI STADIUM (MOTERA), AHMEDABAD",

        trafficTitle:
          "TRAFFIC ADVISORY",

        traffic:
          "Roads directly surrounding Gates 1 & 2 (Motera Stadium Road) are blocked for private vehicles on match days. Unauthorized street parking may be towed. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "On-Site Stadium Complex",
            busNumbers:
              "22",
            booking:
              "Yes",
            slots:
              "2W: ~10,000 • 4W: ~3,000",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-200 flat",
            travel:
              "Walk: 5-8 min",
          },
          {
            name:
              "4D Square Mall Grounds",
            busNumbers:
              "4D, 4E, 4U",
            booking:
              "No (Offline)",
            slots:
              "2W: 500+ • 4W: 300+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 18-20 min",
          },
          {
            name:
              "Acher Depot & Grounds",
            busNumbers:
              "75, 401, 503",
            booking:
              "No (Offline)",
            slots:
              "2W: 800+ • 4W: 400+",
            pricing:
              "2W ₹20-40 flat • 4W ₹80-120 flat",
            travel:
              "Walk: 15-17 min",
          },
          {
            name:
              "Sabarmati Riverfront Lots",
            busNumbers:
              "87, 90-SH, 3D",
            booking:
              "Yes / Limited",
            slots:
              "Total: 1,500+",
            pricing:
              "2W ₹20-30/hr • 4W ₹50-80/hr",
            travel:
              "Walk: 25-30 min",
          },
        ],

        travelTitle:
          "Ahmedabad Metro & Bus Connections",

        travel:
          "Nearest metro: Motera Stadium Metro Station. Park-and-ride and match-day bus connections can be used for the stadium approach.",

        securityTitle:
          "Entry & Security",

        security:
          "Follow the assigned parking route and stadium entry signs. Match-day security and traffic controls remain in force.",
      };
    }

    if (name.includes("wankhede")) {
      return {
        title:
          "WANKHEDE STADIUM, MUMBAI",

        trafficTitle:
          "TRAFFIC ADVISORY",

        traffic:
          "Roads directly surrounding Wankhede Stadium are designated zero-parking zones on match days. Private vehicles are restricted in controlled areas. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "On-Site Stadium Complex",
            busNumbers:
              "22",
            booking:
              "No (Restricted)",
            slots:
              "2W: 0 • 4W: Restricted",
            pricing:
              "Pass holders only",
            travel:
              "Walk: 1-3 min",
          },
          {
            name:
              "Nariman Point Multi-Level / Pay & Park",
            busNumbers:
              "A-137, A-115",
            booking:
              "Yes / On-site",
            slots:
              "2W: 800+ • 4W: 1,200+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-200 flat",
            travel:
              "Walk: 12-15 min",
          },
          {
            name:
              "CR2 Mall Multi-Level Parking",
            busNumbers:
              "108, 138",
            booking:
              "No (Offline)",
            slots:
              "2W: 300+ • 4W: 500+",
            pricing:
              "2W ₹40-60/hr • 4W ₹80-150/hr",
            travel:
              "Walk: 15-18 min",
          },
          {
            name:
              "CSMT Station & Ballard Estate Lots",
            busNumbers:
              "121, 122",
            booking:
              "Yes / Limited",
            slots:
              "Total: 1,500+",
            pricing:
              "2W ₹20-40 flat • 4W ₹70-120 flat",
            travel:
              "Walk: 18-22 min",
          },
        ],

        travelTitle:
          "Mumbai Suburban Local Trains & Metro",

        travel:
          "Churchgate Station is the main rail connection for the stadium precinct. Marine Lines also provides access to the venue area.",

        securityTitle:
          "Bus Drop-Off & Security",

        security:
          "Follow event staff and traffic police directions. Carry valid entry credentials and avoid restricted roads and unauthorised roadside parking.",
      };
    }

    if (
      name.includes("rajiv gandhi") ||
      name.includes("hyderabad")
    ) {
      return {
        title:
          "RAJIV GANDHI INTERNATIONAL STADIUM, HYDERABAD",

        trafficTitle:
          "TRAFFIC ADVISORY",

        traffic:
          "Roads along the Uppal-Ramanthapur Inner Ring Road near the stadium are controlled on match days. Private vehicles may be restricted without special passes. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "On-Site Stadium Pass Lots",
            busNumbers:
              "113K, 115B",
            booking:
              "No (Restricted)",
            slots:
              "2W: Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: 1-3 min",
          },
          {
            name:
              "TSIC / Genpact Open Grounds",
            busNumbers:
              "18R, 113M",
            booking:
              "Yes / On-site",
            slots:
              "2W: 1,500+ • 4W: 2,000+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 8-10 min",
          },
          {
            name:
              "NGRI & Habsiguda Public Parking",
            busNumbers:
              "113F, 113A",
            booking:
              "No (Offline)",
            slots:
              "2W: 800+ • 4W: 600+",
            pricing:
              "2W ₹20-40 flat • 4W ₹80-120 flat",
            travel:
              "Walk: 12-15 min",
          },
          {
            name:
              "Uppal Circle & Little Flower Grounds",
            busNumbers:
              "71A, 17H",
            booking:
              "Yes / Limited",
            slots:
              "Total: 1,200+",
            pricing:
              "2W ₹20-30 flat • 4W ₹70-100 flat",
            travel:
              "Walk: 15-18 min",
          },
        ],

        travelTitle:
          "Hyderabad Metro",

        travel:
          "Stadium Metro Station on the Blue Line provides a direct approach to the venue. Uppal and nearby metro connections can also support match-day travel.",

        securityTitle:
          "Bus Drop-Off & Entry",

        security:
          "Use authorised drop-off points and follow stadium/security directions. Gates may open well before match start for crowd management.",
      };
    }

    if (
      name.includes("hpca") ||
      name.includes("dharamshala")
    ) {
      return {
        title:
          "HPCA STADIUM, DHARAMSHALA",

        trafficTitle:
          "TRAFFIC & MOUNTAIN ROADS ADVISORY",

        traffic:
          "Roads leading from Lower Dharamshala towards the stadium can be converted into controlled one-way and zero-parking zones on match days. Arrive early for heavy traffic.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP Grounds",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Very Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Police Ground / Dari Grounds",
            busNumbers:
              "HRTC / Local",
            booking:
              "Yes / On-site",
            slots:
              "2W: 1,000+ • 4W: 1,200+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-200 flat",
            travel:
              "Walk: 15-20 min",
          },
          {
            name:
              "Dharamshala ISBT & Municipal Parking",
            busNumbers:
              "HRTC",
            booking:
              "No (Offline)",
            slots:
              "2W: 500+ • 4W: 800+",
            pricing:
              "2W ₹20-40 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 20-25 min",
          },
          {
            name:
              "Kacheri Adda & Degree College Parking",
            busNumbers:
              "Local / HRTC",
            booking:
              "Yes / Limited",
            slots:
              "Total: 700+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 12-15 min",
          },
        ],

        travelTitle:
          "Airport, Rail & Mountain Transit",

        travel:
          "Kangra Airport is the nearest airport connection. Bus, shuttle and local transport connections should be used according to match-day directions.",

        securityTitle:
          "Entry & Weather",

        security:
          "Allow extra time for security and changing mountain-road conditions. Carry only permitted items inside the stadium.",
      };
    }

    if (
      name.includes("arun jaitley")
    ) {
      return {
        title:
          "ARUN JAITLEY STADIUM, NEW DELHI",

        trafficTitle:
          "TRAFFIC & PARKING ADVISORY",

        traffic:
          "Roads around the stadium can experience severe congestion on match days. General spectator parking may be restricted inside the stadium premises.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP Grounds",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Very Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Velodrome Road & Rajghat Parking",
            busNumbers:
              "—",
            booking:
              "Yes / Park-&-Ride",
            slots:
              "2W: 1,500+ • 4W: 2,000+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-200 flat",
            travel:
              "Shuttle: ~5 min",
          },
          {
            name:
              "Mata Sundari College & Appu Ghar Lot",
            busNumbers:
              "261, 354",
            booking:
              "Yes / First-come",
            slots:
              "2W: 800+ • 4W: 1,000+",
            pricing:
              "2W ₹20-40 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 15-18 min",
          },
          {
            name:
              "Shanti Van & Red Fort Parking Grounds",
            busNumbers:
              "118 Ext, 405",
            booking:
              "No (Offline)",
            slots:
              "Total: 2,500+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 22-25 min",
          },
        ],

        travelTitle:
          "Metro, Rail & Air Transit",

        travel:
          "Delhi Gate and ITO metro connections support access to the stadium area. Park-and-ride facilities can reduce the need to drive directly into controlled zones.",

        securityTitle:
          "Gate Entry & Security",

        security:
          "Follow the gate printed on your ticket and match-day security instructions. Gates may open several hours before the match.",
      };
    }

    if (
      name.includes("ekana") ||
      name.includes("atal bihari") ||
      name.includes("lucknow")
    ) {
      return {
        title:
          "EKANA CRICKET STADIUM, LUCKNOW",

        trafficTitle:
          "HIGHWAY & EXPRESSWAY TRAFFIC ADVISORY",

        traffic:
          "Amar Shahid Path can experience heavy match-day traffic. Vehicles without valid stadium parking passes may be diverted at approach junctions. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP P1/P2/P3",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Palassio Mall & BBD University Grounds",
            busNumbers:
              "UPSRTC / City Bus",
            booking:
              "Yes / Park-&-Ride",
            slots:
              "2W: 2,000+ • 4W: 3,500+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-200 flat",
            travel:
              "Shuttle: ~5 min",
          },
          {
            name:
              "HCL IT City & Water Park Parking",
            busNumbers:
              "UPSRTC / City Bus",
            booking:
              "Yes / First-come",
            slots:
              "2W: 1,500+ • 4W: 2,500+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 20-25 min",
          },
          {
            name:
              "CG City & Medanta Open Parking Grounds",
            busNumbers:
              "UPSRTC / Shuttle",
            booking:
              "No (Offline)",
            slots:
              "Total: 4,000+",
            pricing:
              "2W ₹20-40 flat • 4W ₹100-150 flat",
            travel:
              "Walk: 25-30 min",
          },
        ],

        travelTitle:
          "Metro, Rail & Airport Connections",

        travel:
          "Transport Nagar and nearby metro connections provide access towards Ekana. Shuttle and city-bus services may be used according to event arrangements.",

        securityTitle:
          "Gate Entry & Security",

        security:
          "Use the entrance associated with your ticket and follow stadium security instructions. Restricted items must not be carried inside.",
      };
    }

    if (
      name.includes("shaheed veer narayan") ||
      name.includes("raipur")
    ) {
      return {
        title:
          "SHAHEED VEER NARAYAN SINGH INTERNATIONAL CRICKET STADIUM, RAIPUR",

        trafficTitle:
          "HIGHWAY & NAYA RAIPUR EXPRESSWAY TRAFFIC ADVISORY",

        traffic:
          "NH-53 and Expressway approaches can experience heavy congestion on match days. Vehicles without valid stadium parking passes may be diverted. Arrive early or use dedicated match-day shuttle buses.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP (P1/P2/P3)",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Sector 3 General Public Parking",
            busNumbers:
              "BRTS-1",
            booking:
              "Yes / Pay-&-Park",
            slots:
              "2W: ~3,000 • 4W: ~4,000",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Shuttle: 3-5 min",
          },
          {
            name:
              "Purkhouti Muktangan Grounds",
            busNumbers:
              "Match Bus",
            booking:
              "Yes / First-come",
            slots:
              "2W: ~2,000+ • 4W: ~2,500+",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Walk: 25-30 min",
          },
          {
            name:
              "CBD Open Grounds",
            busNumbers:
              "BRTS-2",
            booking:
              "No (Offline)",
            slots:
              "Total: 5,000+",
            pricing:
              "2W ₹20-40/day • 4W ₹80-120/day",
            travel:
              "Bus/Auto: 10-12 min",
          },
        ],

        travelTitle:
          "BRTS Bus & Express Connectors",

        travel:
          "Dedicated BRTS and match-day shuttle services can connect major city points to the stadium precinct.",

        securityTitle:
          "Safe Entry & Security",

        security:
          "Follow the gate distribution printed on your ticket. Carry only permitted items and allow sufficient time for perimeter security checks.",
      };
    }

    if (
      name.includes("maharaja") ||
      name.includes("mullanpur") ||
      name.includes("yadavindra")
    ) {
      return {
        title:
          "MAHARAJA YADAVINDRA SINGH CRICKET STADIUM, MULLANPUR",

        trafficTitle:
          "HIGHWAY & CHANDIGARH-MULLANPUR ROAD TRAFFIC ADVISORY",

        traffic:
          "Chandigarh-Kharar Highway and New Chandigarh Ring Road can experience heavy match-day congestion. Vehicles without valid stadium parking passes may be diverted at major junctions.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP (P1/P2)",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Sector 4 & 5 Open Parking Grounds",
            busNumbers:
              "CTU-201",
            booking:
              "Yes / Pay-&-Park",
            slots:
              "2W: ~2,500+ • 4W: ~3,500+",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Shuttle: 3-5 min",
          },
          {
            name:
              "Omaxe New Chandigarh Visitor Lot",
            busNumbers:
              "Match Bus",
            booking:
              "Yes / First-come",
            slots:
              "2W: ~1,800+ • 4W: ~2,000+",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Walk: 25-30 min",
          },
          {
            name:
              "Eco City Phase 1 Overflow Grounds",
            busNumbers:
              "CTU Special",
            booking:
              "No (Offline)",
            slots:
              "Total: 4,500+",
            pricing:
              "2W ₹20-40/day • 4W ₹80-120/day",
            travel:
              "Bus/Auto: 8-10 min",
          },
        ],

        travelTitle:
          "Bus, Rail & Airport Connections",

        travel:
          "Special match buses and shuttle services may operate from Chandigarh and nearby transport hubs towards the stadium ring road.",

        securityTitle:
          "Safe Entry & Security",

        security:
          "Use the access gate shown on your ticket and follow match-day security directions. Allow extra time for controlled traffic.",
      };
    }

    if (
      name.includes("barsapara") ||
      name.includes("guwahati")
    ) {
      return {
        title:
          "BARSAPARA CRICKET STADIUM (ACA STADIUM), GUWAHATI",

        trafficTitle:
          "AK AZAD ROAD & LALGANESH ROAD TRAFFIC ADVISORY",

        traffic:
          "AK Azad Road and nearby junctions can experience heavy congestion on match days. Some private-vehicle approaches may be diverted. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP (P1/P2)",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Champawati Field Parking",
            busNumbers:
              "ASTC-1",
            booking:
              "Yes / Pay-&-Park",
            slots:
              "2W: ~1,500 • 4W: ~2,000+",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Shuttle: 2-4 min",
          },
          {
            name:
              "Lalganesh Open Grounds",
            busNumbers:
              "Match Bus",
            booking:
              "Yes / First-come",
            slots:
              "2W: ~2,000+ • 4W: ~1,800+",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Walk: 18-20 min",
          },
          {
            name:
              "Lakhidhar Bora Field Overflow",
            busNumbers:
              "ASTC Special",
            booking:
              "No (Offline)",
            slots:
              "Total: 3,500+",
            pricing:
              "2W ₹20-40/day • 4W ₹80-120/day",
            travel:
              "Bus/Auto: 8-12 min",
          },
        ],

        travelTitle:
          "Bus, Rail & Airport Connections",

        travel:
          "ASTC and match-day shuttle services can connect major city stops with the stadium approach.",

        securityTitle:
          "Safe Entry & Security",

        security:
          "Follow stadium and traffic directions. Gates may open early and security checks are enforced at perimeter entrances.",
      };
    }

    if (
      name.includes("eden gardens")
    ) {
      return {
        title:
          "EDEN GARDENS STADIUM, KOLKATA",

        trafficTitle:
          "MAIDAN & KINGSWAY TRAFFIC ADVISORY",

        traffic:
          "Key roads around the Eden Gardens and Maidan can be closed or restricted to general vehicle traffic on match days. Roadside parking is strictly prohibited.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Stadium On-Site VIP (Club House)",
            busNumbers:
              "—",
            booking:
              "No (Restricted)",
            slots:
              "2W: Limited • 4W: Pass Holders",
            pricing:
              "Pass only",
            travel:
              "Walk: Direct",
          },
          {
            name:
              "Babughat / Strand Road Parking",
            busNumbers:
              "Bus / Ferry",
            booking:
              "Yes / Pay-&-Park",
            slots:
              "2W: ~1,200+ • 4W: ~1,500+",
            pricing:
              "2W ₹30-50/day • 4W ₹100-150/day",
            travel:
              "Walk: 8-10 min",
          },
          {
            name:
              "Curzon Park / Park Street Decks",
            busNumbers:
              "Metro / Bus",
            booking:
              "Yes / FASTag",
            slots:
              "2W: ~2,500+ • 4W: ~2,000+",
            pricing:
              "2W ₹40-60/day • 4W ₹100-200/day",
            travel:
              "Walk: 12-15 min",
          },
          {
            name:
              "Rawdon Street / Park Street Overflow",
            busNumbers:
              "BUS",
            booking:
              "No (Offline)",
            slots:
              "Total: 3,000+",
            pricing:
              "2W ₹30-50/day • 4W ₹80-150/day",
            travel:
              "Taxi/Bus: 8-10 min",
          },
        ],

        travelTitle:
          "Metro, Rail, Ferry & Airport Access",

        travel:
          "Esplanade Metro provides a direct central connection to the Maidan area. Rail and ferry connections can also support access around the venue.",

        securityTitle:
          "Entry & Security Restrictions",

        security:
          "Carry valid entry credentials and follow gate-specific instructions. Only permitted items may be taken inside.",
      };
    }

    if (
      name.includes("chidambaram") ||
      name.includes("chepauk")
    ) {
      return {
        title:
          "M. A. CHIDAMBARAM STADIUM (CHEPAUK), CHENNAI",

        trafficTitle:
          "TRAFFIC ADVISORY",

        traffic:
          "Roads surrounding Chepauk Stadium are designated zero-parking zones on match days. Vehicles parked on restricted roads or sidewalks may be towed. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "On-Site Stadium / MCC",
            busNumbers:
              "12G, 27B",
            booking:
              "No (Restricted)",
            slots:
              "2W: 0 • 4W: Restricted",
            pricing:
              "Pass holders only",
            travel:
              "Walk: 1-3 min",
          },
          {
            name:
              "Kalaivana Arangam",
            busNumbers:
              "S96, 13",
            booking:
              "No / On-site",
            slots:
              "2W: ~400+ • 4W: ~300+",
            pricing:
              "2W ₹20-40 flat • 4W ₹50-100 flat",
            travel:
              "Walk: 8-10 min",
          },
          {
            name:
              "PWD Parking Lot",
            busNumbers:
              "29A, 40L",
            booking:
              "No (Offline)",
            slots:
              "2W: ~300+ • 4W: ~200+",
            pricing:
              "2W ₹20-50 flat • 4W ₹50-100 flat",
            travel:
              "Walk: 4-6 min",
          },
          {
            name:
              "Madras University / MMC",
            busNumbers:
              "102, 109",
            booking:
              "Limited / App",
            slots:
              "Total: 1,200+",
            pricing:
              "2W ₹20-40 flat • 4W ₹50-100 flat",
            travel:
              "Walk: 12-15 min",
          },
        ],

        travelTitle:
          "Chennai Metro & Suburban / MRTS",

        travel:
          "Govt Estate Metro and Chepauk MRTS provide access to the stadium precinct, with nearby bus connections for the final approach.",

        securityTitle:
          "Bus Drop-Off & Entry",

        security:
          "Carry your physical or valid digital ticket. Follow the designated bus drop-off and stadium entry route.",
      };
    }

    if (
      name.includes("sawai") ||
      name.includes("mansingh") ||
      name.includes("jaipur")
    ) {
      return {
        title:
          "SAWAI MANSINGH STADIUM (SMS STADIUM), JAIPUR",

        trafficTitle:
          "TRAFFIC ADVISORY",

        traffic:
          "Roads directly surrounding SMS Stadium can become zero-parking zones on match days. Private vehicles are restricted in controlled areas. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "On-Site Stadium Complex",
            busNumbers:
              "22",
            booking:
              "No (Restricted)",
            slots:
              "2W: 0 • 4W: Restricted",
            pricing:
              "Pass holders only",
            travel:
              "Walk: 1-3 min",
          },
          {
            name:
              "SMS Investment Ground",
            busNumbers:
              "1A, 7",
            booking:
              "Yes / On-site",
            slots:
              "2W: ~600+ • 4W: ~900+",
            pricing:
              "2W ₹30-50 flat • 4W ₹100-200 flat",
            travel:
              "Walk: 5-8 min",
          },
          {
            name:
              "Rambagh Circle Open Grounds",
            busNumbers:
              "5, 18",
            booking:
              "No (Offline)",
            slots:
              "2W: ~250 • 4W: ~400+",
            pricing:
              "2W ₹40-60/hr • 4W ₹80-150/hr",
            travel:
              "Walk: 10-14 min",
          },
          {
            name:
              "Statue Circle & Civil Lines Lots",
            busNumbers:
              "11, 3A",
            booking:
              "Yes / Limited",
            slots:
              "Total: 1,200+",
            pricing:
              "2W ₹20-40 flat • 4W ₹70-120 flat",
            travel:
              "Walk: 16-20 min",
          },
        ],

        travelTitle:
          "Jaipur Metro & Trains",

        travel:
          "Ram Nagar Metro and Civil Lines connections support access to the stadium area. Jaipur railway connections can be combined with local transport.",

        securityTitle:
          "Bus Drop-Off & Entry",

        security:
          "Follow the ticketed gate route and allow enough time for security screening before the match.",
      };
    }

    if (
      name.includes("chinnaswamy")
    ) {
      return {
        title:
          "M. CHINNASWAMY STADIUM, BENGALURU",

        trafficTitle:
          "TRAFFIC POLICE ADVISORY",

        traffic:
          "Parking is strictly prohibited on nearby controlled roads around Cubbon Road, MG Road, Kasturba Road and Queens Road. Unauthorised parking may be towed. Arrive early.",

        disclaimer:
          baseDisclaimer,

        lots: [
          {
            name:
              "Shivajinagar BMTC MLCP",
            busNumbers:
              "368F, 2100, 290-A, 150",
            booking:
              "No (Offline)",
            slots:
              "2W: ~300 • 4W: ~100",
            pricing:
              "2W ₹10-30/hr • 4W ₹20-50/hr",
            travel:
              "Walk: 10-12 min",
          },
          {
            name:
              "St. Joseph's High",
            busNumbers:
              "302D, 13, 129, 342-F",
            booking:
              "No (Offline)",
            slots:
              "2W: ~300+ • 4W: ~200+",
            pricing:
              "2W ₹50-100 flat • 4W ₹150-250 flat",
            travel:
              "Walk: 12-15 min",
          },
          {
            name:
              "UB City MLCP",
            busNumbers:
              "291R, 121-BA, 129, 368F",
            booking:
              "No (FASTag) Tickets",
            slots:
              "Total: ~1,600",
            pricing:
              "2W ₹30-50/hr • 4W ₹50-100/hr",
            travel:
              "Walk: 12-15 min",
          },
          {
            name:
              "Freedom Park MLCP",
            busNumbers:
              "129, 138, 139, 144",
            booking:
              "Yes / Limited",
            slots:
              "Total: 1,000+",
            pricing:
              "2W ₹15-30/hr • 4W ₹30-60/hr",
            travel:
              "Walk: 25-30 min",
          },
        ],

        travelTitle:
          "Namma Metro (Fastest Route)",

        travel:
          "Cubbon Park Station and MG Road Station provide access to the stadium precinct, with several minutes of walking from the gates.",

        securityTitle:
          "Bus Drop-Off Points",

        security:
          "Use designated stadium bus stops and pedestrian routes. Follow traffic police directions after the match when road congestion is highest.",
      };
    }

    return {
      title:
        `${stadiumName}`.toUpperCase(),

      trafficTitle:
        "TRAFFIC ADVISORY",

      traffic:
        parkingInfo.instructions,

      disclaimer:
        baseDisclaimer,

      lots: [
        {
          name:
            "Authorised Match-Day Parking",
          busNumbers:
            "—",
          booking:
            "See Arrangement",
          slots:
            "Subject to match-day allocation",
          pricing:
            "See parking arrangement",
          travel:
            parkingInfo.gate,
        },
        {
          name:
            "Nearby Designated Facilities",
          busNumbers:
            "—",
          booking:
            parkingMode ===
            "prebooking"
              ? "Yes / Limited"
              : "No",
          slots:
            "Subject to availability",
          pricing:
            "Varies by facility",
          travel:
            parkingInfo.note,
        },
      ],

      travelTitle:
        "Match-Day Travel Tips",

      travel:
        parkingInfo.location,

      securityTitle:
        "Safe Entry & Security",

      security:
        parkingInfo.instructions,
    };
  };

  const parkingInfo =
    getParkingInformation();

  const parkingGuide =
    getStadiumParkingGuide();

  /* =====================================================
     PRE-BOOKABLE PARKING LOTS
  ===================================================== */

  const isLotPrebookable = (lot) => {
    const booking = String(
      lot?.booking || ""
    )
      .trim()
      .toLowerCase();

    return booking.startsWith("yes");
  };

  const prebookableLots =
    parkingGuide?.lots?.filter(
      isLotPrebookable
    ) || [];

  /* =====================================================
     PARKING MODE TITLE
  ===================================================== */

  const getParkingModeTitle = () => {
    switch (parkingMode) {
      case "prebooking":
        return "Parking Pre-Booking Available";

      case "designated":
        return "Designated Parking";

      case "firstcome":
        return "First-Come, First-Served Parking";

      case "unavailable":
        return "Parking Unavailable / Restricted";

      default:
        return "Parking Unavailable / Restricted";
    }
  };

  /* =====================================================
     PARKING MODE DESCRIPTION
  ===================================================== */

  const getParkingModeDescription = () => {
    switch (parkingMode) {
      case "prebooking":
        return "Parking slots can be reserved online for this match.";

      case "designated":
        return "Designated parking is available, but individual parking slots cannot be reserved online.";

      case "firstcome":
        return "Parking is available on a first-come, first-served basis. Online slot reservation is not available.";

      case "unavailable":
        return "Parking is unavailable or restricted for this match.";

      default:
        return "Parking is unavailable or restricted for this match.";
    }
  };

  /* =====================================================
     LOAD PARKING
  ===================================================== */

  useEffect(() => {
    const loadParking = async () => {
      console.log(
        "================================"
      );

      console.log(
        "PARKING LOAD STARTED"
      );

      console.log(
        "MATCH ID:",
        matchId
      );

      console.log(
        "PARKING MODE:",
        parkingMode
      );

      console.log(
        "VEHICLE TYPE:",
        vehicleType
      );

      console.log(
        "================================"
      );

      if (parkingMode !== "prebooking") {
        console.log(
          "Parking slots NOT loaded because mode is:",
          parkingMode
        );

        setParkingSlots([]);
        setSelectedSlot(null);
        setLoading(false);
        setError("");

        return;
      }

      /* ---------------------------------------------
         Parking slots are loaded only after the user
         enters the parking-slot page.
      --------------------------------------------- */

      if (parkingStage !== "slots") {
        console.log(
          "Parking slots waiting for the user to click Continue to Parking."
        );

        setLoading(false);
        return;
      }

      if (!matchId) {
        console.error(
          "Parking cannot load because MATCH ID is missing."
        );

        setError(
          "Match information is missing. Parking cannot be loaded."
        );

        setParkingSlots([]);

        return;
      }

      try {
        setLoading(true);
        setError("");
        setSelectedSlot(null);

        const token =
          localStorage.getItem("token");

        const parkingUrl =
          `${API_URL}/parking/match/${matchId}`;

        console.log(
          "PARKING API URL:",
          parkingUrl
        );

        const response =
          await fetch(
            parkingUrl,
            {
              method: "GET",

              headers: {
                "Content-Type":
                  "application/json",

                ...(token
                  ? {
                      Authorization:
                        `Bearer ${token}`,
                    }
                  : {}),
              },
            }
          );

        console.log(
          "PARKING RESPONSE STATUS:",
          response.status
        );

        const data =
          await response.json();

        console.log(
          "================================"
        );

        console.log(
          "PARKING LOAD RESPONSE:",
          data
        );

        console.log(
          "================================"
        );

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to load parking slots."
          );
        }

        let slots =
          data?.parkingSlots ||
          data?.parking ||
          data?.slots ||
          data?.data ||
          [];

        console.log(
          "RAW PARKING SLOTS:",
          slots
        );

        if (!Array.isArray(slots)) {
          slots = [];
        }

        /*
         * Accept different vehicle field names.
         */

        const filteredSlots =
          slots.filter((slot) => {
            const type =
              String(
                slot?.vehicleType ||
                  slot?.vehicle ||
                  slot?.type ||
                  ""
              )
                .trim()
                .toLowerCase();

            /*
             * If database does not specify
             * vehicle type, allow the slot.
             */

            if (!type) {
              return true;
            }

            /*
             * Accept common names.
             */

            if (
              vehicleType === "car" &&
              (
                type === "car" ||
                type === "fourwheeler" ||
                type === "four-wheeler" ||
                type === "four wheeler"
              )
            ) {
              return true;
            }

            if (
              vehicleType === "bike" &&
              (
                type === "bike" ||
                type === "motorcycle" ||
                type === "twowheeler" ||
                type === "two-wheeler" ||
                type === "two wheeler"
              )
            ) {
              return true;
            }

            return false;
          });

        console.log(
          "FILTERED PARKING SLOTS:",
          filteredSlots
        );

        console.log(
          "FILTERED SLOT COUNT:",
          filteredSlots.length
        );

        setParkingSlots(
          filteredSlots
        );
      } catch (err) {
        console.error(
          "Parking loading error:",
          err
        );

        setError(
          err?.message ||
            "Unable to load parking slots."
        );

        setParkingSlots([]);
      } finally {
        setLoading(false);
      }
    };

    loadParking();
  }, [
    matchId,
    vehicleType,
    parkingMode,
    parkingStage,
  ]);

  /* =====================================================
     PARKING LOT SPECIFIC SLOTS

     Show only the parking slots that belong to the
     parking place selected by the user.

     The parkingPlace value comes directly from MongoDB
     so slots are no longer divided artificially between
     parking lots.
  ===================================================== */

  const parkingSlotsForSelectedLot =
    useMemo(() => {
      if (!selectedParkingLot) {
        return parkingSlots;
      }

      const selectedPlace =
        String(
          selectedParkingLot.name ||
            ""
        )
          .trim()
          .toLowerCase();

      if (!selectedPlace) {
        return parkingSlots;
      }

      return parkingSlots.filter(
        (slot) => {
          const slotPlace =
            String(
              slot?.parkingPlace ||
                ""
            )
              .trim()
              .toLowerCase();

          return (
            slotPlace ===
            selectedPlace
          );
        }
      );
    }, [
      parkingSlots,
      selectedParkingLot,
    ]);

  /* =====================================================
     SLOT STATUS
  ===================================================== */

  const getSlotStatus =
    (slot) => {
      const status =
        String(
          slot?.status ||
            slot?.availability ||
            "available"
        )
          .trim()
          .toLowerCase();

      if (
        status === "booked" ||
        status === "occupied" ||
        status === "unavailable" ||
        status === "reserved"
      ) {
        return "booked";
      }

      return "available";
    };

  /* =====================================================
     SLOT ID
  ===================================================== */

  const getSlotId =
    (slot) =>
      slot?._id ||
      slot?.id ||
      slot?.parkingId ||
      slot?.slotId ||
      null;

  /* =====================================================
     SLOT NAME
  ===================================================== */

  const getSlotName =
    (slot, index) =>
      slot?.slotNumber ||
      slot?.number ||
      slot?.name ||
      `${vehicleType === "car" ? "C" : "B"}${
        index + 1
      }`;

  /* =====================================================
     SELECT SLOT
  ===================================================== */

  const handleSelectSlot =
    (slot) => {
      if (
        getSlotStatus(slot) !==
        "available"
      ) {
        return;
      }

      setSelectedSlot(slot);
    };

  /* =====================================================
     SORT PARKING SLOTS
  ===================================================== */

  const sortedParkingSlots =
    useMemo(() => {
      const copy = [
        ...parkingSlotsForSelectedLot,
      ];

      return copy.sort(
        (a, b) => {
          const aName =
            String(
              getSlotName(a, 0)
            );

          const bName =
            String(
              getSlotName(b, 0)
            );

          const aNum =
            Number(
              aName.match(/\d+/)?.[0] ||
                0
            );

          const bNum =
            Number(
              bName.match(/\d+/)?.[0] ||
                0
            );

          return aNum - bNum;
        }
      );
    }, [parkingSlotsForSelectedLot]);

  /* =====================================================
     MAP ROWS
  ===================================================== */

  const parkingRows =
    useMemo(() => {
      const rows = [];

      for (
        let i = 0;
        i < sortedParkingSlots.length;
        i += 4
      ) {
        rows.push(
          sortedParkingSlots.slice(
            i,
            i + 4
          )
        );
      }

      return rows;
    }, [
      sortedParkingSlots,
    ]);

  /* =====================================================
     COUNTS
  ===================================================== */

  const availableCount =
    parkingSlotsForSelectedLot.filter(
      (slot) =>
        getSlotStatus(slot) ===
        "available"
    ).length;

  const bookedCount =
    parkingSlotsForSelectedLot.filter(
      (slot) =>
        getSlotStatus(slot) ===
        "booked"
    ).length;

  /* =====================================================
     OPEN PARKING SLOT PAGE
  ===================================================== */

  const handleContinueToParking =
    (lot) => {
      if (
        parkingMode !==
        "prebooking"
      ) {
        return;
      }

      if (
        !lot ||
        !isLotPrebookable(lot)
      ) {
        return;
      }

      setSelectedParkingLot(
        lot
      );

      setSelectedSlot(null);
      setError("");

      setParkingStage(
        "slots"
      );
    };

  /* =====================================================
     RESERVE PARKING
  ===================================================== */

  const handleContinue =
    async () => {
      if (!selectedSlot) {
        alert(
          "Please select a parking slot or choose Skip Parking."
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

      if (!matchId) {
        alert(
          "Match information is missing."
        );
        return;
      }

      const parkingId =
        getSlotId(selectedSlot);

      if (!parkingId) {
        alert(
          "Selected parking slot does not have a database ID."
        );
        return;
      }

      try {
        setReserving(true);
        setError("");

        console.log(
          "RESERVING PARKING:",
          {
            parkingId,
            matchId,
            vehicleType,
          }
        );

        const response =
          await fetch(
            `${API_URL}/parking/reserve`,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body:
                JSON.stringify({
                  parkingId,
                  matchId,
                }),
            }
          );

        const data =
          await response.json();

        console.log(
          "PARKING RESERVATION RESPONSE:",
          data
        );

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Unable to reserve parking slot."
          );
        }

        const reservedParking =
          data?.parking ||
          data?.parkingSlot ||
          data?.slot ||
          selectedSlot;

        const reservedId =
          reservedParking?._id ||
          parkingId;

        const reservedPrice =
          Number(
            reservedParking?.price ||
              selectedSlot?.price ||
              0
          );

        const paymentData = {
          stadium,

          stadiumId,

          stadiumName,

          match,

          matchId,

          parkingLot:
            selectedParkingLot,

          parkingLotName:
            selectedParkingLot?.name ||
            "",

          teamA,

          teamB,

          seats,

          seatIds:
            seats
              .map(
                (seat) =>
                  seat?._id ||
                  seat?.id ||
                  seat?.seatId
              )
              .filter(Boolean),

          parking: {
            slot:
              reservedParking,

            slotId:
              reservedId,

            vehicleType,

            price:
              reservedPrice,
          },

          parkingSkipped:
            false,

          parkingMode,

          parkingLocation:
            parkingInfo.location,

          parkingInstructions:
            parkingInfo.instructions,

          seatTotal,

          parkingTotal:
            reservedPrice,

          total:
            seatTotal +
            reservedPrice,
        };

        if (
          typeof onContinue ===
          "function"
        ) {
          onContinue(
            paymentData
          );
        }
      } catch (err) {
        console.error(
          "Parking reservation error:",
          err
        );

        setError(
          err?.message ||
            "Unable to reserve parking slot."
        );
      } finally {
        setReserving(false);
      }
    };

  /* =====================================================
     SKIP PARKING
  ===================================================== */

  const handleSkipParking =
    () => {
      const skipData = {
        stadium,

        stadiumId,

        stadiumName,

        match,

        matchId,

        teamA,

        teamB,

        seats,

        seatIds:
          seats
            .map(
              (seat) =>
                seat?._id ||
                seat?.id ||
                seat?.seatId
            )
            .filter(Boolean),

        parking: null,

        parkingSkipped:
          true,

        parkingMode,

        parkingLocation:
          parkingInfo.location,

        parkingInstructions:
          parkingInfo.instructions,

        seatTotal,

        parkingTotal:
          0,

        total:
          seatTotal,
      };

      if (
        typeof onContinue ===
        "function"
      ) {
        onContinue(
          skipData
        );
      }
    };

  /* =====================================================
     BACK
  ===================================================== */

  const handleBack =
    () => {
      /* ---------------------------------------------
         If the user is on the parking-slot page,
         go back to the stadium parking information
         page first.
      --------------------------------------------- */

      if (
        parkingStage ===
        "slots"
      ) {
        setParkingStage(
          "info"
        );

        setError("");

        return;
      }

      /* ---------------------------------------------
         On the first parking-information page,
         preserve the existing Back to Seats flow.
      --------------------------------------------- */

      if (
        typeof onBack ===
        "function"
      ) {
        onBack();
      }
    };

  /* =====================================================
     PARKING SLOT COMPONENT
  ===================================================== */

  const renderParkingSlot =
    (slot, index) => {
      const slotId =
        getSlotId(slot) ||
        `slot-${index}`;

      const slotNumber =
        getSlotName(
          slot,
          index
        );

      const status =
        getSlotStatus(slot);

      const selected =
        selectedSlot &&
        String(
          getSlotId(selectedSlot)
        ) ===
          String(
            getSlotId(slot)
          );

      const price =
        Number(
          slot?.price ||
            slot?.amount ||
            0
        );

      return (
        <button
          key={String(slotId)}
          type="button"
          className={`
            professional-parking-slot
            ${
              status === "booked"
                ? "professional-slot-booked"
                : ""
            }
            ${
              selected
                ? "professional-slot-selected"
                : ""
            }
          `}
          disabled={
            status === "booked" ||
            reserving
          }
          onClick={() =>
            handleSelectSlot(slot)
          }
        >
          <div className="professional-slot-line">

            <span className="professional-slot-number">
              {slotNumber}
            </span>

            <span
              className={`professional-slot-status ${
                status === "booked"
                  ? "status-booked"
                  : selected
                  ? "status-selected"
                  : "status-available"
              }`}
            >
              {status === "booked"
                ? "BOOKED"
                : selected
                ? "SELECTED"
                : "OPEN"}
            </span>

          </div>

          <div className="professional-slot-center">

            <div className="parking-wheel-mark wheel-left"></div>

            <div className="parking-car">

              <div className="car-window"></div>

              <div className="car-light light-one"></div>

              <div className="car-light light-two"></div>

            </div>

            <div className="parking-wheel-mark wheel-right"></div>

          </div>

          <div className="professional-slot-footer">

            <span>
              {vehicleType === "car"
                ? "CAR BAY"
                : "BIKE BAY"}
            </span>

            <strong>
              ₹
              {price.toLocaleString(
                "en-IN"
              )}
            </strong>

          </div>
        </button>
      );
    };

  /* =====================================================
     NON-BOOKABLE PARKING MESSAGE
  ===================================================== */

  const renderParkingModeMessage =
    () => {
      return (
        <div className="parking-message">

          <div className="message-icon">
            {parkingMode ===
            "unavailable"
              ? ""
              : ""}
          </div>

          <h3>
            {getParkingModeTitle()}
          </h3>

          <p>
            {getParkingModeDescription()}
          </p>

          {parkingMode !==
            "unavailable" && (
            <>
              <p>
                <strong>
                  Where to park:
                </strong>{" "}
                {parkingInfo.location}
              </p>

              <p>
                <strong>
                  Parking Instructions:
                </strong>{" "}
                {parkingInfo.instructions}
              </p>

              <p>
                <strong>
                  Stadium Access:
                </strong>{" "}
                {parkingInfo.gate}
              </p>

              <p>
                <strong>
                  Important:
                </strong>{" "}
                {parkingInfo.note}
              </p>
            </>
          )}

          {parkingMode ===
            "firstcome" && (
            <p>
              <strong>
                Availability:
              </strong>{" "}
              Parking spaces are subject
              to availability when you
              arrive. Online parking slot
              reservation is not available.
            </p>
          )}

          {parkingMode ===
            "designated" && (
            <p>
              <strong>
                Online Booking:
              </strong>{" "}
              Individual parking slots
              cannot be reserved through
              CricFusion for this match.
            </p>
          )}

          {parkingMode ===
            "unavailable" && (
            <>
              <p>
                <strong>
                  Restriction:
                </strong>{" "}
                Parking is not available
                for this match through
                CricFusion.
              </p>

              <p>
                Please use public transport
                or another authorised travel
                arrangement for this match.
              </p>
            </>
          )}

        </div>
      );
    };

  /* =====================================================
     STADIUM INFORMATION PAGE

     This page appears first after Seat Selection.
     Parking slots are NOT loaded here.
  ===================================================== */

  const renderStadiumInformationPage =
    () => {
      return (
        <section
          className="parking-guide-page"
          style={{
            background:
              "#050505",
            border:
              "1px solid rgba(199,204,214,0.18)",
            borderRadius:
              "20px",
            overflow:
              "hidden",
            color:
              "#ffffff",
            boxShadow:
              "0 20px 50px rgba(0,0,0,0.35)",
          }}
        >
          {/* =============================================
              GUIDE TITLE
          ============================================= */}

          <div
            style={{
              background:
                "linear-gradient(90deg, #dff7ff, #b6f3ff)",
              color:
                "#08111f",
              padding:
                "24px 28px 20px",
              borderBottom:
                "4px solid #ff7a00",
            }}
          >
            <div
              style={{
                fontSize:
                  "12px",
                fontWeight:
                  "800",
                letterSpacing:
                  "0.16em",
                marginBottom:
                  "8px",
                opacity:
                  0.72,
              }}
            >
              CRICFUSION • PARKING GUIDE
            </div>

            <h2
              style={{
                margin:
                  0,
                fontSize:
                  "clamp(22px, 3vw, 36px)",
                lineHeight:
                  1.15,
                fontWeight:
                  900,
              }}
            >
              {parkingGuide.title}
            </h2>

            <p
              style={{
                margin:
                  "8px 0 0",
                fontSize:
                  "14px",
                fontWeight:
                  700,
                opacity:
                  0.75,
              }}
            >
              Match-Day Parking, Public Transit & Travel Guide
            </p>

            <div
              style={{
                marginTop:
                  "14px",
                fontSize:
                  "13px",
                fontWeight:
                  700,
              }}
            >
              {matchName}
            </div>
          </div>

          <div
            style={{
              padding:
                "22px",
              display:
                "grid",
              gap:
                "18px",
            }}
          >
            {/* ===========================================
                TRAFFIC ADVISORY
            =========================================== */}

            <div
              style={{
                borderLeft:
                  "5px solid #ff7a00",
                background:
                  "rgba(255,122,0,0.07)",
                padding:
                  "16px 18px",
                borderRadius:
                  "8px",
              }}
            >
              <div
                style={{
                  color:
                    "#ff9b42",
                  fontSize:
                    "13px",
                  fontWeight:
                    900,
                  letterSpacing:
                    "0.06em",
                  marginBottom:
                    "6px",
                }}
              >
                ⚠ {parkingGuide.trafficTitle}
              </div>

              <p
                style={{
                  margin:
                    0,
                  fontSize:
                    "14px",
                  lineHeight:
                    1.6,
                  color:
                    "#f4f4f4",
                }}
              >
                {parkingGuide.traffic}
              </p>
            </div>

            {/* ===========================================
                DISCLAIMER
            =========================================== */}

            <div
              style={{
                borderLeft:
                  "5px solid #5bbcff",
                background:
                  "rgba(91,188,255,0.06)",
                padding:
                  "16px 18px",
                borderRadius:
                  "8px",
              }}
            >
              <div
                style={{
                  color:
                    "#72c7ff",
                  fontSize:
                    "13px",
                  fontWeight:
                    900,
                  letterSpacing:
                    "0.06em",
                  marginBottom:
                    "6px",
                }}
              >
                ℹ DISCLAIMER
              </div>

              <p
                style={{
                  margin:
                    0,
                  fontSize:
                    "13px",
                  lineHeight:
                    1.6,
                  color:
                    "#d7d7d7",
                }}
              >
                {parkingGuide.disclaimer}
              </p>
            </div>

            {/* ===========================================
                PARKING LOTS TABLE
            =========================================== */}

            <div>
              <div
                style={{
                  color:
                    "#ffffff",
                  fontSize:
                    "18px",
                  fontWeight:
                    900,
                  letterSpacing:
                    "0.03em",
                  marginBottom:
                    "12px",
                }}
              >
                MATCH-DAY PARKING LOTS & TRANSIT DETAILS
              </div>

              <div
                style={{
                  overflowX:
                    "auto",
                  border:
                    "1px solid rgba(255,255,255,0.1)",
                  borderRadius:
                    "10px",
                }}
              >
                <table
                  style={{
                    width:
                      "100%",
                    borderCollapse:
                      "collapse",
                    minWidth:
                      "980px",
                    fontSize:
                      "12px",
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        background:
                          "#d8f7ff",
                        color:
                          "#101820",
                      }}
                    >
                      <th
                        style={{
                          padding:
                            "12px",
                          textAlign:
                            "left",
                          fontWeight:
                            900,
                        }}
                      >
                        PARKING LOT
                      </th>

                      <th
                        style={{
                          padding:
                            "12px",
                          textAlign:
                            "left",
                          fontWeight:
                            900,
                        }}
                      >
                        PRE-BOOKING
                      </th>

                      <th
                        style={{
                          padding:
                            "12px",
                          textAlign:
                            "left",
                          fontWeight:
                            900,
                        }}
                      >
                        SLOTS
                      </th>

                      <th
                        style={{
                          padding:
                            "12px",
                          textAlign:
                            "left",
                          fontWeight:
                            900,
                        }}
                      >
                        PRICING (2W / 4W)
                      </th>

                      <th
                        style={{
                          padding:
                            "12px",
                          textAlign:
                            "left",
                          fontWeight:
                            900,
                        }}
                      >
                        BUS NUMBER
                      </th>

                      <th
                        style={{
                          padding:
                            "12px",
                          textAlign:
                            "left",
                          fontWeight:
                            900,
                        }}
                      >
                        TRAVEL TIME
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {parkingGuide.lots.map(
                      (
                        lot,
                        index
                      ) => {
                        const yes =
                          String(
                            lot.booking ||
                              ""
                          )
                            .toLowerCase()
                            .includes(
                              "yes"
                            );

                        return (
                          <tr
                            key={
                              `${lot.name}-${index}`
                            }
                            style={{
                              borderTop:
                                "1px solid rgba(255,255,255,0.08)",
                            }}
                          >
                            <td
                              style={{
                                padding:
                                  "13px 12px",
                                color:
                                  "#ffffff",
                                fontWeight:
                                  800,
                                verticalAlign:
                                  "top",
                              }}
                            >
                              {lot.name}
                            </td>

                            <td
                              style={{
                                padding:
                                  "11px 12px",
                                verticalAlign:
                                  "middle",
                                fontWeight:
                                  900,
                                color:
                                  yes
                                    ? "#68e08c"
                                    : "#ff6b6b",
                                minWidth:
                                  "250px",
                              }}
                            >
                              <div
                                style={{
                                  display:
                                    "flex",
                                  flexDirection:
                                    "row",
                                  alignItems:
                                    "center",
                                  justifyContent:
                                    "space-between",
                                  gap:
                                    "10px",
                                  width:
                                    "100%",
                                }}
                              >
                                <span>
                                  {lot.booking}
                                </span>

                                {parkingMode ===
                                  "prebooking" &&
                                  isLotPrebookable(
                                    lot
                                  ) && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleContinueToParking(
                                          lot
                                        )
                                      }
                                      style={{
                                        border:
                                          "1px solid rgba(126,231,255,0.45)",
                                        background:
                                          "linear-gradient(135deg, #7427d8, #a855f7)",
                                        color:
                                          "#ffffff",
                                        borderRadius:
                                          "7px",
                                        padding:
                                          "7px 12px",
                                        fontSize:
                                          "10px",
                                        lineHeight:
                                          1.2,
                                        fontWeight:
                                          900,
                                        cursor:
                                          "pointer",
                                        whiteSpace:
                                          "nowrap",
                                        flexShrink:
                                          0,
                                        minWidth:
                                          "150px",
                                        textAlign:
                                          "center",
                                        boxShadow:
                                          "0 4px 12px rgba(126,70,200,0.22)",
                                      }}
                                    >
                                      Continue to Parking →
                                    </button>
                                  )}
                              </div>
                            </td>

                            <td
                              style={{
                                padding:
                                  "13px 12px",
                                color:
                                  "#d9d9d9",
                                verticalAlign:
                                  "top",
                              }}
                            >
                              {lot.slots}
                            </td>

                            <td
                              style={{
                                padding:
                                  "13px 12px",
                                color:
                                  "#d9d9d9",
                                verticalAlign:
                                  "top",
                              }}
                            >
                              {lot.pricing}
                            </td>

                            <td
                              style={{
                                padding:
                                  "13px 12px",
                                color:
                                  "#d9d9d9",
                                verticalAlign:
                                  "top",
                                fontWeight:
                                  800,
                                whiteSpace:
                                  "pre-line",
                              }}
                            >
                              {lot.busNumbers ||
                                "—"}
                            </td>

                            <td
                              style={{
                                padding:
                                  "13px 12px",
                                color:
                                  "#d9d9d9",
                                verticalAlign:
                                  "top",
                              }}
                            >
                              {lot.travel}
                            </td>
                          </tr>
                        );
                      }
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ===========================================
                TRAVEL TIPS
            =========================================== */}

            <div>
              <div
                style={{
                  fontSize:
                    "18px",
                  fontWeight:
                    900,
                  marginBottom:
                    "12px",
                  paddingBottom:
                    "9px",
                  borderBottom:
                    "2px solid rgba(126,231,255,0.55)",
                }}
              >
                MATCH DAY TRAVEL TIPS
              </div>

              <div
                style={{
                  display:
                    "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(280px, 1fr))",
                  gap:
                    "14px",
                }}
              >
                <div
                  style={{
                    background:
                      "rgba(255,255,255,0.035)",
                    border:
                      "1px solid rgba(255,255,255,0.08)",
                    borderRadius:
                      "12px",
                    padding:
                      "16px",
                  }}
                >
                  <div
                    style={{
                      color:
                        "#6ed8ff",
                      fontWeight:
                        900,
                      marginBottom:
                        "8px",
                      fontSize:
                        "14px",
                    }}
                  >
                     {parkingGuide.travelTitle}
                  </div>

                  <p
                    style={{
                      margin:
                        0,
                      color:
                        "#dddddd",
                      lineHeight:
                        1.65,
                      fontSize:
                        "13px",
                    }}
                  >
                    {parkingGuide.travel}
                  </p>
                </div>

                <div
                  style={{
                    background:
                      "rgba(255,255,255,0.035)",
                    border:
                      "1px solid rgba(255,255,255,0.08)",
                    borderRadius:
                      "12px",
                    padding:
                      "16px",
                  }}
                >
                  <div
                    style={{
                      color:
                        "#6ee7a3",
                      fontWeight:
                        900,
                      marginBottom:
                        "8px",
                      fontSize:
                        "14px",
                    }}
                  >
                     {parkingGuide.securityTitle}
                  </div>

                  <p
                    style={{
                      margin:
                        0,
                      color:
                        "#dddddd",
                      lineHeight:
                        1.65,
                      fontSize:
                        "13px",
                    }}
                  >
                    {parkingGuide.security}
                  </p>
                </div>
              </div>
            </div>

            {/* ===========================================
                PARKING ARRANGEMENT STATUS
            =========================================== */}

            <div
              style={{
                padding:
                  "15px 17px",
                borderRadius:
                  "12px",
                border:
                  parkingMode ===
                  "prebooking"
                    ? "1px solid rgba(110,231,163,0.35)"
                    : "1px solid rgba(255,255,255,0.12)",
                background:
                  parkingMode ===
                  "prebooking"
                    ? "rgba(110,231,163,0.08)"
                    : "rgba(255,255,255,0.035)",
              }}
            >
              <strong
                style={{
                  display:
                    "block",
                  fontSize:
                    "14px",
                  marginBottom:
                    "5px",
                }}
              >
                {getParkingModeTitle()}
              </strong>

              <span
                style={{
                  fontSize:
                    "13px",
                  color:
                    "#d6d6d6",
                }}
              >
                {getParkingModeDescription()}
              </span>
            </div>

            {/* ===========================================
                ACTIONS
            =========================================== */}

            <div
              style={{
                display:
                  "flex",
                flexWrap:
                  "wrap",
                gap:
                  "12px",
                justifyContent:
                  "flex-end",
                marginTop:
                  "4px",
              }}
            >
              {parkingMode ===
                "prebooking" && (
                <button
                  type="button"
                  className="parking-skip-btn"
                  onClick={
                    handleSkipParking
                  }
                >
                  Skip Parking →
                </button>
              )}

              {parkingMode !==
                "prebooking" && (
                <button
                  type="button"
                  className="parking-continue-btn"
                  onClick={
                    handleSkipParking
                  }
                >
                  Continue to Payment →
                </button>
              )}
            </div>
          </div>
        </section>
      );
    };

  /* =====================================================
     PAGE
  ===================================================== */

  return (
    <div className="parking-page">

      {/* HEADER */}

      <header className="parking-header">

        <button
          type="button"
          className="parking-back-btn"
          onClick={handleBack}
        >
          ← Back to Seats
        </button>

        <div className="parking-header-content">

          <span className="parking-eyebrow">
            CRICFUSION PARKING
          </span>

          <h1>
            Reserve Your Parking
          </h1>

          <p>
            {parkingStage ===
            "slots" &&
            selectedParkingLot?.name
              ? selectedParkingLot.name
              : stadiumName}
          </p>

          <small>
            {parkingStage ===
            "slots" &&
            selectedParkingLot?.name
              ? `${stadiumName} • ${matchName}`
              : matchName}
          </small>

        </div>

      </header>

      <main className="parking-container">

        {parkingStage === "info" ? (
          renderStadiumInformationPage()
        ) : (
          <>
        {/* LOCATION CARD */}

        <section className="parking-location-card">

          <div className="parking-location-icon">
            
          </div>

          <div className="parking-location-content">

            <span>
              PARKING LOT
            </span>

            <h2>
              {selectedParkingLot?.name ||
                stadiumName}
            </h2>

            <p>
              {selectedParkingLot?.name
                ? `At ${stadiumName}. ${parkingInfo.location}`
                : parkingInfo.location}
            </p>

            <p>
              <strong>
                Instructions:
              </strong>{" "}
              {parkingInfo.instructions}
            </p>

            <div className="parking-route">

              <div className="route-step">

                <span className="route-number">
                  01
                </span>

                <span>
                  Stadium Gate
                </span>

              </div>

              <div className="route-line"></div>

              <div className="route-step">

                <span className="route-number">
                  02
                </span>

                <span>
                  Parking Entry
                </span>

              </div>

              <div className="route-line"></div>

              <div className="route-step">

                <span className="route-number">
                  03
                </span>

                <span>
                  Parking Area
                </span>

              </div>

              <div className="route-line"></div>

              <div className="route-step">

                <span className="route-number">
                  04
                </span>

                <span>
                  Stadium Walkway
                </span>

              </div>

            </div>

          </div>

        </section>

        {/* PARKING ARRANGEMENT */}

        <section className="vehicle-section">

          <div className="section-title">

            <span>
              PARKING ARRANGEMENT
            </span>

            <h2>
              {getParkingModeTitle()}
            </h2>

            <p>
              {getParkingModeDescription()}
            </p>

          </div>

          {parkingMode ===
            "prebooking" && (
            <div className="vehicle-options">

              <button
                type="button"
                className={`vehicle-card ${
                  vehicleType === "car"
                    ? "vehicle-active"
                    : ""
                }`}
                onClick={() =>
                  setVehicleType("car")
                }
              >

                <div className="vehicle-icon">
                  
                </div>

                <div>

                  <strong>
                    Car
                  </strong>

                  <span>
                    Four-wheeler parking
                  </span>

                </div>

                <div className="vehicle-check">
                  {vehicleType ===
                  "car"
                    ? "✓"
                    : ""}
                </div>

              </button>

              <button
                type="button"
                className={`vehicle-card ${
                  vehicleType === "bike"
                    ? "vehicle-active"
                    : ""
                }`}
                onClick={() =>
                  setVehicleType("bike")
                }
              >

                <div className="vehicle-icon">
                  
                </div>

                <div>

                  <strong>
                    Bike
                  </strong>

                  <span>
                    Two-wheeler parking
                  </span>

                </div>

                <div className="vehicle-check">
                  {vehicleType ===
                  "bike"
                    ? "✓"
                    : ""}
                </div>

              </button>

            </div>
          )}

        </section>

        {/* PARKING SLOTS */}

        {parkingMode ===
        "prebooking" ? (

          <section className="parking-slots-section">

            <div className="parking-section-header">

              <div>

                <span>
                  STEP 2
                </span>

                <h2>
                  Select Parking Slot
                  {selectedParkingLot?.name
                    ? ` — ${selectedParkingLot.name}`
                    : ""}
                </h2>

                <p>
                  Choose an available bay
                  from this parking lot.
                </p>

              </div>

              <div className="parking-live-info">

                <div className="parking-live-count">

                  <span className="live-dot"></span>

                  <span>
                    LIVE AVAILABILITY
                  </span>

                </div>

                <div className="parking-counts">

                  <span>

                    <strong>
                      {availableCount}
                    </strong>

                    Open

                  </span>

                  <span>

                    <strong className="booked-number">
                      {bookedCount}
                    </strong>

                    Booked

                  </span>

                </div>

              </div>

            </div>

            <div className="parking-map-legend">

              <div>
                <span className="legend-box legend-open"></span>
                Available
              </div>

              <div>
                <span className="legend-box legend-selected"></span>
                Selected
              </div>

              <div>
                <span className="legend-box legend-booked"></span>
                Booked
              </div>

            </div>

            {loading && (
              <div className="parking-message">

                <div className="parking-spinner"></div>

                <h3>
                  Loading parking map...
                </h3>

                <p>
                  Checking live parking
                  availability.
                </p>

              </div>
            )}

            {!loading &&
              error && (
                <div className="parking-message error-message">

                  <div className="message-icon">
                  </div>

                  <h3>
                    Unable to load parking
                  </h3>

                  <p>
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      window.location.reload()
                    }
                  >
                    Try Again
                  </button>

                </div>
              )}

            {!loading &&
              !error &&
              parkingSlots.length ===
                0 && (
                <div className="parking-message">

                  <div className="message-icon">
                  </div>

                  <h3>
                    No parking slots available
                  </h3>

                  <p>
                    No {vehicleType} parking
                    slots are currently
                    available.
                  </p>

                </div>
              )}

            {!loading &&
              !error &&
              parkingSlots.length >
                0 && (

                <div className="professional-parking-map">

                  <div className="map-top-zone">

                    <div className="entry-gate">

                      <span>
                        ENTRY
                      </span>

                      <strong>
                        ↓
                      </strong>

                    </div>

                    <div className="parking-sign">

                      <span className="parking-sign-icon">
                        P
                      </span>

                      <div>

                        <strong>
                          {vehicleType ===
                          "car"
                            ? "CAR PARKING"
                            : "BIKE PARKING"}
                        </strong>

                        <span>
                          MATCH DAY PARKING
                        </span>

                      </div>

                    </div>

                    <div className="exit-gate">

                      <span>
                        EXIT
                      </span>

                      <strong>
                        ↑
                      </strong>

                    </div>

                  </div>

                  <div className="parking-road-label">

                    <span>
                      ← TRAFFIC FLOW →
                    </span>

                  </div>

                  <div className="parking-floor">

                    <div className="parking-boundary">

                      <div className="zone-label zone-left">
                        ZONE A
                      </div>

                      <div className="zone-label zone-right">
                        ZONE B
                      </div>

                      <div className="parking-rows">

                        {parkingRows.map(
                          (
                            row,
                            rowIndex
                          ) => {

                            const leftSlot =
                              row[0];

                            const rightSlot =
                              row[1];

                            const leftSlotTwo =
                              row[2];

                            const rightSlotTwo =
                              row[3];

                            return (
                              <div
                                key={`row-${rowIndex}`}
                                className="parking-map-row"
                              >

                                <div className="parking-side parking-side-left">

                                  {leftSlot &&
                                    renderParkingSlot(
                                      leftSlot,
                                      rowIndex *
                                        4
                                    )}

                                  {leftSlotTwo &&
                                    renderParkingSlot(
                                      leftSlotTwo,
                                      rowIndex *
                                          4 +
                                        2
                                    )}

                                </div>

                                <div className="parking-central-lane">

                                  <span>
                                    {rowIndex +
                                      1}
                                  </span>

                                  <div className="lane-center-line"></div>

                                </div>

                                <div className="parking-side parking-side-right">

                                  {rightSlot &&
                                    renderParkingSlot(
                                      rightSlot,
                                      rowIndex *
                                        4 +
                                        1
                                    )}

                                  {rightSlotTwo &&
                                    renderParkingSlot(
                                      rightSlotTwo,
                                      rowIndex *
                                          4 +
                                        3
                                    )}

                                </div>

                              </div>
                            );
                          }
                        )}

                      </div>

                      <div className="pedestrian-walkway">

                        <span>
                          
                        </span>

                        <strong>
                          STADIUM PEDESTRIAN WALKWAY
                        </strong>

                        <span>
                          →
                        </span>

                      </div>

                    </div>

                  </div>

                  <div className="map-bottom-zone">

                    <div className="security-zone">

                      <span>
                        SECURITY CHECK
                      </span>

                    </div>

                    <div className="stadium-direction">

                      <span>
                        STADIUM
                      </span>

                      <strong>
                        →
                      </strong>

                    </div>

                  </div>

                </div>
              )}

          </section>

        ) : (

          <section className="parking-slots-section">

            <div className="parking-section-header">

              <div>

                <span>
                  PARKING INFORMATION
                </span>

                <h2>
                  {parkingMode ===
                  "unavailable"
                    ? "Parking Restrictions"
                    : "Where Can I Park?"}
                </h2>

                <p>
                  {getParkingModeDescription()}
                </p>

              </div>

            </div>

            {renderParkingModeMessage()}

          </section>
        )}

        {/* SUMMARY */}

        <section className="parking-summary">

          <div className="summary-left">

            <span>
              STEP 3
            </span>

            <h2>
              Booking Summary
            </h2>

            <p>
              Review your seats and parking
              before payment.
            </p>

          </div>

          <div className="summary-content">

            <div className="summary-row">

              <div>

                <span>
                  Stadium
                </span>

                <strong>
                  {stadiumName}
                </strong>

              </div>

            </div>

            <div className="summary-row">

              <div>

                <span>
                  Match
                </span>

                <strong>
                  {matchName}
                </strong>

              </div>

            </div>

            <div className="summary-row">

              <div>

                <span>
                  Selected Seats
                </span>

                <strong>
                  {seats.length > 0
                    ? seats
                        .map(
                          (seat) =>
                            seat?.seatNumber ||
                            seat?.label ||
                            "Seat"
                        )
                        .join(", ")
                    : "No seats selected"}
                </strong>

              </div>

              <strong>
                ₹
                {seatTotal.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

            <div className="summary-row">

              <div>

                <span>
                  Parking
                </span>

                <strong>

                  {selectedSlot
                    ? `${selectedParkingLot?.name || "Parking Lot"} • ${getSlotName(
                        selectedSlot,
                        0
                      )} • ${
                        vehicleType ===
                        "car"
                          ? "Car"
                          : "Bike"
                      }`
                    : parkingMode ===
                      "prebooking"
                    ? selectedParkingLot?.name
                      ? `${selectedParkingLot.name} • No parking selected`
                      : "No parking selected"
                    : parkingMode ===
                      "designated"
                    ? "Designated parking"
                    : parkingMode ===
                      "firstcome"
                    ? "First-come, first-served"
                    : "Parking unavailable"}

                </strong>

              </div>

              <strong>
                ₹
                {parkingPrice.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

            <div className="summary-total">

              <span>
                Total Amount
              </span>

              <strong>
                ₹
                {total.toLocaleString(
                  "en-IN"
                )}
              </strong>

            </div>

            <div className="parking-action-buttons">

              {parkingMode ===
                "prebooking" && (
                <button
                  type="button"
                  className="parking-continue-btn"
                  onClick={
                    handleContinue
                  }
                  disabled={
                    !selectedSlot ||
                    reserving
                  }
                >
                  {reserving
                    ? "Reserving Parking..."
                    : "Continue to Payment →"}
                </button>
              )}

              {parkingMode !==
                "prebooking" && (
                <button
                  type="button"
                  className="parking-continue-btn"
                  onClick={
                    handleSkipParking
                  }
                  disabled={
                    reserving
                  }
                >
                  Continue to Payment →
                </button>
              )}

              {parkingMode ===
                "prebooking" && (
                <button
                  type="button"
                  className="parking-skip-btn"
                  onClick={
                    handleSkipParking
                  }
                  disabled={
                    reserving
                  }
                >
                  Skip Parking →
                </button>
              )}

            </div>

          </div>

        </section>
          </>
        )}

      </main>

    </div>
  );
}

export default Parking;