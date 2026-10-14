import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import "./Ticket.css";

/* =====================================================
   API URL

   Automatically uses the same computer hostname/IP
   that opened the CricFusion frontend.
===================================================== */

const API_URL =
  `${window.location.protocol}//${window.location.hostname}:5000/api`;

/* =====================================================
   TEAM LOGOS

   Keep your existing imports here exactly as they are.
===================================================== */

import rcbLogo from "./assets/teams/rcb.png";
import cskLogo from "./assets/teams/csk.png";
import miLogo from "./assets/teams/mi.png";
import kkrLogo from "./assets/teams/kkr.png";
import rrLogo from "./assets/teams/rr.png";
import srhLogo from "./assets/teams/srh.png";
import dcLogo from "./assets/teams/dc.png";
import pbksLogo from "./assets/teams/pbks.png";
import gtLogo from "./assets/teams/gt.png";
import lsgLogo from "./assets/teams/lsg.png";

import miWplLogo from "./assets/teams/mi-wpl.png";
import dcWplLogo from "./assets/teams/dc-wpl.png";
import rcbWplLogo from "./assets/teams/rcb-wpl.png";
import upwWplLogo from "./assets/teams/upw-wpl.png";
import ggWplLogo from "./assets/teams/gg-wpl.png";

/* =====================================================
   IPL TEAM LOGOS
===================================================== */

const IPL_TEAM_LOGOS = {
  "royal challengers bengaluru":
    rcbLogo,

  "royal challengers bangalore":
    rcbLogo,

  "royal challengers":
    rcbLogo,

  rcb:
    rcbLogo,

  "chennai super kings":
    cskLogo,

  "chennai super king":
    cskLogo,

  csk:
    cskLogo,

  "mumbai indians":
    miLogo,

  "mumbai indian":
    miLogo,

  mi:
    miLogo,

  "kolkata knight riders":
    kkrLogo,

  "kolkata knight rider":
    kkrLogo,

  kkr:
    kkrLogo,

  "rajasthan royals":
    rrLogo,

  "rajasthan royal":
    rrLogo,

  rr:
    rrLogo,

  "sunrisers hyderabad":
    srhLogo,

  sunrisers:
    srhLogo,

  srh:
    srhLogo,

  "delhi capitals":
    dcLogo,

  "delhi capital":
    dcLogo,

  dc:
    dcLogo,

  "punjab kings":
    pbksLogo,

  "punjab king":
    pbksLogo,

  pbks:
    pbksLogo,

  "gujarat titans":
    gtLogo,

  "gujarat titan":
    gtLogo,

  gt:
    gtLogo,

  "lucknow super giants":
    lsgLogo,

  "lucknow super giant":
    lsgLogo,

  lsg:
    lsgLogo,
};

/* =====================================================
   WPL TEAM LOGOS
===================================================== */

const WPL_TEAM_LOGOS = {
  "mumbai indians":
    miWplLogo,

  "mumbai indian":
    miWplLogo,

  "mumbai indians women":
    miWplLogo,

  mi:
    miWplLogo,

  "delhi capitals":
    dcWplLogo,

  "delhi capital":
    dcWplLogo,

  "delhi capitals women":
    dcWplLogo,

  dc:
    dcWplLogo,

  "royal challengers bengaluru":
    rcbWplLogo,

  "royal challengers bangalore":
    rcbWplLogo,

  "royal challengers":
    rcbWplLogo,

  "royal challengers bengaluru women":
    rcbWplLogo,

  rcb:
    rcbWplLogo,

  "up warriorz":
    upwWplLogo,

  "up warrior":
    upwWplLogo,

  "up warriorz women":
    upwWplLogo,

  upw:
    upwWplLogo,

  "gujarat giants":
    ggWplLogo,

  "gujarat giant":
    ggWplLogo,

  "gujarat giants women":
    ggWplLogo,

  gg:
    ggWplLogo,
};

/* =====================================================
   HELPERS
===================================================== */

const normalizeText = (
  value = ""
) =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(
      /[_-]+/g,
      " "
    )
    .replace(
      /\s+/g,
      " "
    );

const getTeamName = (
  team,
  fallback = ""
) => {
  if (!team) {
    return fallback;
  }

  if (
    typeof team ===
    "string"
  ) {
    return team;
  }

  return (
    team.name ||
    team.teamName ||
    team.shortName ||
    team.team ||
    fallback
  );
};

const getTeamLogo = (
  team,
  teamName = "",
  league = ""
) => {
  const name =
    team?.name ||
    team?.teamName ||
    team?.shortName ||
    team?.team ||
    teamName ||
    "";

  const normalizedName =
    normalizeText(name);

  const normalizedLeague =
    normalizeText(
      league
    );

  const isWpl =
    normalizedLeague.includes(
      "wpl"
    ) ||
    normalizedLeague.includes(
      "women"
    );

  if (
    isWpl &&
    WPL_TEAM_LOGOS[
      normalizedName
    ]
  ) {
    return WPL_TEAM_LOGOS[
      normalizedName
    ];
  }

  if (
    IPL_TEAM_LOGOS[
      normalizedName
    ]
  ) {
    return IPL_TEAM_LOGOS[
      normalizedName
    ];
  }

  if (
    WPL_TEAM_LOGOS[
      normalizedName
    ]
  ) {
    return WPL_TEAM_LOGOS[
      normalizedName
    ];
  }

  if (team?.logo) {
    return team.logo;
  }

  if (team?.image) {
    return team.image;
  }

  if (team?.logoUrl) {
    return team.logoUrl;
  }

  if (team?.imageUrl) {
    return team.imageUrl;
  }

  if (team?.logoPath) {
    return team.logoPath;
  }

  return null;
};

const getInitials = (
  name = ""
) => {
  const words =
    String(name)
      .trim()
      .split(/\s+/)
      .filter(Boolean);

  if (!words.length) {
    return "T";
  }

  if (
    words.length === 1
  ) {
    return words[0]
      .substring(0, 2)
      .toUpperCase();
  }

  return (
    words[0].charAt(0) +
    words[1].charAt(0)
  ).toUpperCase();
};

const formatDate = (
  dateValue
) => {
  if (!dateValue) {
    return "Date unavailable";
  }

  const date =
    new Date(dateValue);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return dateValue;
  }

  return date.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

const formatTime = (
  dateValue,
  fallbackTime = ""
) => {
  if (fallbackTime) {
    return fallbackTime;
  }

  if (!dateValue) {
    return "Time unavailable";
  }

  const date =
    new Date(dateValue);

  if (
    Number.isNaN(
      date.getTime()
    )
  ) {
    return "";
  }

  return date.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );
};

const formatMoney = (
  amount
) => {
  const number =
    Number(amount || 0);

  return `₹${number.toLocaleString(
    "en-IN"
  )}`;
};

/* =====================================================
   TICKET
===================================================== */

function Ticket({
  booking = null,
  bookingData,
  selectedMatch,
  onBack,
  onHome,
  onBackToHome,
  onMyBookings,
}) {
  const [match, setMatch] =
    useState(
      bookingData?.match ||
        selectedMatch ||
        booking?.match ||
        null
    );

  const [
    loadingMatch,
    setLoadingMatch,
  ] = useState(false);

  /* =====================================================
     EMAIL SENDING
  ===================================================== */

  const [
    sendingEmail,
    setSendingEmail,
  ] = useState(false);

  const [
    emailSent,
    setEmailSent,
  ] = useState(false);

  const finalBooking =
    useMemo(
      () =>
        booking ||
        bookingData ||
        {},
      [
        booking,
        bookingData,
      ]
    );

  const matchId =
    finalBooking?.matchId ||
    finalBooking?.match?._id ||
    finalBooking?.match?.id ||
    selectedMatch?._id ||
    selectedMatch?.id ||
    selectedMatch?.matchId ||
    null;

  /* =====================================================
     LOAD MATCH
  ===================================================== */

  useEffect(() => {
    let cancelled =
      false;

    const loadMatch =
      async () => {
        if (
          match &&
          (
            match.teamA ||
            match.teamB ||
            match.team1 ||
            match.team2
          )
        ) {
          return;
        }

        if (!matchId) {
          return;
        }

        try {
          setLoadingMatch(
            true
          );

          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await fetch(
              `${API_URL}/matches/${matchId}`,
              {
                headers:
                  token
                    ? {
                        Authorization:
                          `Bearer ${token}`,
                      }
                    : {},
              }
            );

          if (
            !response.ok
          ) {
            throw new Error(
              "Unable to load match"
            );
          }

          const data =
            await response.json();

          if (
            cancelled
          ) {
            return;
          }

          setMatch(
            data?.match ||
              data?.data ||
              data
          );
        } catch (error) {
          console.error(
            "Ticket match loading error:",
            error
          );
        } finally {
          if (
            !cancelled
          ) {
            setLoadingMatch(
              false
            );
          }
        }
      };

    loadMatch();

    return () => {
      cancelled = true;
    };
  }, [matchId]);

  const currentMatch =
    match ||
    finalBooking?.match ||
    selectedMatch ||
    {};

  /* =====================================================
     LEAGUE
  ===================================================== */

  const league =
    currentMatch?.league ||
    currentMatch?.tournament ||
    currentMatch?.competition ||
    currentMatch?.type ||
    finalBooking?.league ||
    finalBooking?.tournament ||
    finalBooking?.competition ||
    "";

  /* =====================================================
     TEAM A
  ===================================================== */

  const teamAObject =
    typeof currentMatch?.teamA ===
    "object"
      ? currentMatch.teamA
      : typeof currentMatch?.team1 ===
        "object"
      ? currentMatch.team1
      : finalBooking?.teamA &&
        typeof finalBooking.teamA ===
          "object"
      ? finalBooking.teamA
      : null;

  /* =====================================================
     TEAM B
  ===================================================== */

  const teamBObject =
    typeof currentMatch?.teamB ===
    "object"
      ? currentMatch.teamB
      : typeof currentMatch?.team2 ===
        "object"
      ? currentMatch.team2
      : finalBooking?.teamB &&
        typeof finalBooking.teamB ===
          "object"
      ? finalBooking.teamB
      : null;

  const teamA =
    getTeamName(
      teamAObject,

      typeof currentMatch?.teamA ===
        "string"
        ? currentMatch.teamA
        : typeof currentMatch?.team1 ===
          "string"
        ? currentMatch.team1
        : finalBooking?.teamA ||
            finalBooking?.team1 ||
            ""
    ) ||
    "Team A";

  const teamB =
    getTeamName(
      teamBObject,

      typeof currentMatch?.teamB ===
        "string"
        ? currentMatch.teamB
        : typeof currentMatch?.team2 ===
          "string"
        ? currentMatch.team2
        : finalBooking?.teamB ||
            finalBooking?.team2 ||
            ""
    ) ||
    "Team B";

  const teamALogo =
    getTeamLogo(
      teamAObject,
      teamA,
      league
    );

  const teamBLogo =
    getTeamLogo(
      teamBObject,
      teamB,
      league
    );

  /* =====================================================
     MATCH
  ===================================================== */

  const matchName =
    currentMatch?.name ||
    currentMatch?.matchName ||
    finalBooking?.matchName ||
    `${teamA} vs ${teamB}`;

  const matchDate =
    currentMatch?.date ||
    currentMatch?.matchDate ||
    currentMatch?.startDate ||
    finalBooking?.date ||
    finalBooking?.matchDate ||
    "";

  const matchTime =
    currentMatch?.time ||
    currentMatch?.matchTime ||
    currentMatch?.startTime ||
    finalBooking?.time ||
    finalBooking?.matchTime ||
    formatTime(
      matchDate
    );

  /* =====================================================
     STADIUM
  ===================================================== */

  const stadiumObject =
    currentMatch?.stadium &&
    typeof currentMatch.stadium ===
      "object"
      ? currentMatch.stadium
      : finalBooking?.stadium &&
        typeof finalBooking.stadium ===
          "object"
      ? finalBooking.stadium
      : null;

  const stadiumName =
    stadiumObject?.name ||
    currentMatch?.stadiumName ||
    (
      typeof currentMatch?.stadium ===
      "string"
        ? currentMatch.stadium
        : ""
    ) ||
    finalBooking?.stadiumName ||
    (
      typeof finalBooking?.stadium ===
      "string"
        ? finalBooking.stadium
        : ""
    ) ||
    "Stadium";

  /* =====================================================
     SEATS
  ===================================================== */

  const seats =
    finalBooking?.seats ||
    finalBooking?.selectedSeats ||
    finalBooking?.seatNumbers ||
    [];

  const seatNumbers =
    useMemo(() => {
      if (
        !Array.isArray(
          seats
        )
      ) {
        return [];
      }

      return seats
        .map(
          (seat) => {
            if (
              typeof seat ===
              "string"
            ) {
              return seat;
            }

            return (
              seat?.seatNumber ||
              seat?.number ||
              seat?.name ||
              seat?._id ||
              ""
            );
          }
        )
        .filter(Boolean);
    }, [seats]);

  /* =====================================================
     PARKING
  ===================================================== */

  const parking =
    finalBooking?.parking ||
    finalBooking?.parkingSlot ||
    finalBooking?.selectedParking ||
    null;

  const parkingSlot =
    parking?.slotNumber ||
    parking?.slot ||
    parking?.number ||
    finalBooking?.parkingSlotNumber ||
    "No Parking";

  const parkingType =
    parking?.type ||
    finalBooking?.parkingType ||
    "";

  const parkingPrice =
    Number(
      parking?.price ??
        finalBooking?.parkingPrice ??
        0
    );

  /* =====================================================
     SEAT TOTAL
  ===================================================== */

  const seatTotal =
    useMemo(() => {
      if (
        !Array.isArray(
          seats
        )
      ) {
        return Number(
          finalBooking?.seatTotal ??
            finalBooking?.ticketAmount ??
            0
        );
      }

      const calculated =
        seats.reduce(
          (
            total,
            seat
          ) => {
            if (
              typeof seat ===
              "object"
            ) {
              return (
                total +
                Number(
                  seat?.price ??
                    seat?.amount ??
                    0
                )
              );
            }

            return total;
          },
          0
        );

      if (
        calculated > 0
      ) {
        return calculated;
      }

      return Number(
        finalBooking?.seatTotal ??
          finalBooking?.ticketAmount ??
          0
      );
    }, [
      seats,
      finalBooking,
    ]);

  /* =====================================================
     TOTAL
  ===================================================== */

  const totalAmount =
    Number(
      finalBooking?.totalAmount ??
        finalBooking?.total ??
        finalBooking?.amount ??
        seatTotal +
          parkingPrice
    );

  /* =====================================================
     BOOKING ID
  ===================================================== */

  const bookingId =
    finalBooking?.bookingReference ||
    finalBooking?._id ||
    finalBooking?.bookingId ||
    finalBooking?.id ||
    "CF-TICKET";

  /* =====================================================
     QR
  ===================================================== */

  const qrCode =
    finalBooking?.qrCode ||
    finalBooking?.qr ||
    finalBooking?.qrCodeUrl ||
    null;

  /* =====================================================
     IMAGE ERROR
  ===================================================== */

  const handleLogoError =
    (event) => {
      const image =
        event.currentTarget;

      image.style.display =
        "none";

      const fallback =
        image.parentElement?.querySelector(
          ".team-logo-fallback"
        );

      if (fallback) {
        fallback.style.display =
          "flex";
      }
    };

  /* =====================================================
     HOME
  ===================================================== */

  const handleHome = () => {
    if (onHome) {
      onHome();
      return;
    }

    if (onBackToHome) {
      onBackToHome();
      return;
    }

    if (onMyBookings) {
      onMyBookings();
    }
  };

  /* =====================================================
     BACK
  ===================================================== */

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }

    if (onMyBookings) {
      onMyBookings();
      return;
    }

    handleHome();
  };

  /* =====================================================
     SHARE
  ===================================================== */

  const handleShare =
    async () => {
      const shareText =
        `CricFusion Ticket\n\n` +
        `${matchName}\n` +
        `${formatDate(
          matchDate
        )} • ${matchTime}\n` +
        `${stadiumName}\n\n` +
        `Booking ID: ${bookingId}`;

      try {
        if (
          navigator.share
        ) {
          await navigator.share({
            title:
              "CricFusion Ticket",
            text:
              shareText,
          });

          return;
        }

        if (
          navigator.clipboard
        ) {
          await navigator.clipboard.writeText(
            shareText
          );

          alert(
            "Ticket details copied!"
          );

          return;
        }

        alert(
          shareText
        );
      } catch {
        console.log(
          "Share cancelled."
        );
      }
    };

  /* =====================================================
     DOWNLOAD
  ===================================================== */

  const handleDownload = () => {
    window.print();
  };

  /* =====================================================
     SEND TICKET TO EMAIL
===================================================== */

  const handleSendTicketEmail =
    async () => {
      try {
        setSendingEmail(
          true
        );

        setEmailSent(
          false
        );

        const token =
          localStorage.getItem(
            "token"
          );

        if (!token) {
          alert(
            "Please login again to send the ticket to your email."
          );

          return;
        }

        const bookingMongoId =
          finalBooking?._id ||
          finalBooking?.bookingId ||
          finalBooking?.id;

        if (!bookingMongoId) {
          alert(
            "Booking information is missing."
          );

          return;
        }

        const response =
          await fetch(
            `${API_URL}/bookings/${bookingMongoId}/email-ticket`,
            {
              method: "POST",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        const data =
          await response.json();

        if (
          !response.ok ||
          !data.success
        ) {
          throw new Error(
            data.message ||
              "Failed to send ticket email"
          );
        }

        setEmailSent(
          true
        );

        alert(
          `Ticket sent successfully to ${
            data.email ||
            "your registered email"
          }.`
        );
      } catch (error) {
        console.error(
          "Send ticket email error:",
          error
        );

        alert(
          error.message ||
            "Failed to send ticket email."
        );
      } finally {
        setSendingEmail(
          false
        );
      }
    };

  /* =====================================================
     LOADING
  ===================================================== */

  if (
    loadingMatch
  ) {
    return (
      <div className="ticket-page">
        <div className="ticket-header">
          <div className="ticket-brand">
            <img
              src="/cricfusion-logo-transparent.png"
              alt="CricFusion"
            />
          </div>
        </div>

        <div className="ticket-container">
          <div className="ticket-loading">
            Loading your ticket...
          </div>
        </div>
      </div>
    );
  }

  /* =====================================================
     TICKET UI
  ===================================================== */

  return (
    <div className="ticket-page">

      <header className="ticket-header">

        <button
          type="button"
          className="ticket-nav-button"
          onClick={
            handleHome
          }
        >
          ← Home
        </button>

        <div className="ticket-brand">
          <img
            src="/cricfusion-logo-transparent.png"
            alt="CricFusion"
          />
        </div>

        <button
          type="button"
          className="ticket-bookings-button"
          onClick={
            onMyBookings
          }
        >
          🎟 My Bookings
        </button>

      </header>

      <section className="ticket-success">

        <div className="ticket-success-icon">
          ✓
        </div>

        <div>
          <div className="ticket-success-title">
            PAYMENT SUCCESSFUL
          </div>

          <h1>
            Your Ticket is Confirmed!
          </h1>

          <p>
            Your CricFusion match ticket is ready.
          </p>
        </div>

      </section>

      <main className="ticket-container">

        <div className="real-ticket">

          {/* LEFT STRIP */}

          <aside className="ticket-brand-strip">

            <div className="ticket-strip-logo">
              <img
                src="/cricfusion-logo-transparent.png"
                alt="CricFusion"
              />
            </div>

            <div className="ticket-strip-line" />

            <div className="ticket-strip-title">
              OFFICIAL
              <br />
              MATCH
              <br />
              TICKET
            </div>

            <div className="ticket-strip-text">
              CRICFUSION
            </div>

          </aside>

          {/* MAIN BODY */}

          <section className="ticket-body">

            <div className="ticket-match-header">

              <div className="team-side">

                <div className="team-logo-wrapper">

                  {teamALogo ? (
                    <img
                      src={teamALogo}
                      alt={teamA}
                      className="team-logo"
                      onError={
                        handleLogoError
                      }
                    />
                  ) : null}

                  <div
                    className="team-logo-fallback"
                    style={{
                      display:
                        teamALogo
                          ? "none"
                          : "flex",
                    }}
                  >
                    {getInitials(
                      teamA
                    )}
                  </div>

                </div>

                <div className="team-name">
                  {teamA}
                </div>

              </div>

              <div className="vs-block">

                <div className="match-type">
                  {league
                    ? String(
                        league
                      ).toUpperCase()
                    : "CRICKET"}
                </div>

                <div className="vs-text">
                  VS
                </div>

                <div className="match-live">
                  LIVE THE GAME
                </div>

              </div>

              <div className="team-side">

                <div className="team-logo-wrapper">

                  {teamBLogo ? (
                    <img
                      src={teamBLogo}
                      alt={teamB}
                      className="team-logo"
                      onError={
                        handleLogoError
                      }
                    />
                  ) : null}

                  <div
                    className="team-logo-fallback"
                    style={{
                      display:
                        teamBLogo
                          ? "none"
                          : "flex",
                    }}
                  >
                    {getInitials(
                      teamB
                    )}
                  </div>

                </div>

                <div className="team-name">
                  {teamB}
                </div>

              </div>

            </div>

            <div className="ticket-match-name">
              {matchName}
            </div>

            <div className="ticket-date-row">

              <div className="ticket-date-item">
                <span className="ticket-label">
                  DATE
                </span>

                <strong>
                  {formatDate(
                    matchDate
                  )}
                </strong>
              </div>

              <div className="ticket-date-divider" />

              <div className="ticket-date-item">
                <span className="ticket-label">
                  TIME
                </span>

                <strong>
                  {matchTime}
                </strong>
              </div>

              <div className="ticket-date-divider" />

              <div className="ticket-date-item ticket-stadium-item">
                <span className="ticket-label">
                  VENUE
                </span>

                <strong>
                  {stadiumName}
                </strong>
              </div>

            </div>

            <div className="ticket-bottom-info">

              <div className="ticket-bottom-item">

                <span className="bottom-icon">
                  💺
                </span>

                <div>

                  <span className="ticket-label">
                    SEATS
                  </span>

                  <strong>
                    {seatNumbers.length
                      ? seatNumbers.join(
                          ", "
                        )
                      : "N/A"}
                  </strong>

                </div>

              </div>

              <div className="ticket-info-divider" />

              <div className="ticket-bottom-item">

                <span className="bottom-icon">
                  🚗
                </span>

                <div>

                  <span className="ticket-label">
                    PARKING
                  </span>

                  <strong>
                    {parking
                      ? parkingSlot
                      : "Not Selected"}
                  </strong>

                  {parkingType && (
                    <small>
                      {parkingType}
                    </small>
                  )}

                </div>

              </div>

              <div className="ticket-info-divider" />

              <div className="ticket-bottom-item total-item">

                <span className="bottom-icon">
                  ₹
                </span>

                <div>

                  <span className="ticket-label">
                    TOTAL PAID
                  </span>

                  <strong>
                    {formatMoney(
                      totalAmount
                    )}
                  </strong>

                </div>

              </div>

            </div>

            <div className="ticket-body-footer">

              <div>

                <span className="ticket-label">
                  BOOKING ID
                </span>

                <strong>
                  {bookingId}
                </strong>

              </div>

              <div className="ticket-valid">
                ✓ VALID ENTRY PASS
              </div>

            </div>

          </section>

          {/* QR STUB */}

          <aside className="ticket-qr-stub">

            <div className="stub-notch stub-notch-top" />

            <div className="stub-notch stub-notch-bottom" />

            <div className="qr-title">
              DIGITAL TICKET
            </div>

            <div className="ticket-qr">

              {qrCode ? (
                <img
                  src={qrCode}
                  alt="Booking QR Code"
                />
              ) : (
                <div className="qr-placeholder">

                  <div className="qr-pattern">
                    ▦
                  </div>

                  <span>
                    CF
                  </span>

                </div>
              )}

            </div>

            <div className="scan-text">
              SCAN FOR ENTRY
            </div>

            <div className="stub-booking">
              {bookingId}
            </div>

            <div className="barcode-section">

              <div className="barcode">

                {Array.from(
                  {
                    length: 35,
                  },
                  (
                    _,
                    index
                  ) => (
                    <span
                      key={
                        index
                      }
                      style={{
                        width:
                          index %
                            3 ===
                          0
                            ? "3px"
                            : index %
                                2 ===
                              0
                            ? "2px"
                            : "1px",
                      }}
                    />
                  )
                )}

              </div>

              <div className="barcode-number">
                {String(
                  bookingId
                )}
              </div>

            </div>

            <div className="stub-footer">
              CRICFUSION
              <br />
              OFFICIAL ENTRY
            </div>

          </aside>

        </div>

        {/* ACTIONS */}

        <div className="ticket-actions">

          <button
            type="button"
            onClick={
              handleShare
            }
          >
            ⤴ Share Ticket
          </button>

          <button
            type="button"
            onClick={
              handleDownload
            }
          >
            ⇩ Download Ticket
          </button>

          <button
            type="button"
            onClick={
              handleSendTicketEmail
            }
            disabled={
              sendingEmail
            }
          >
            {sendingEmail
              ? "⏳ Sending Ticket..."
              : emailSent
              ? "✓ Ticket Sent to Email"
              : "📧 Send Ticket to Email"}
          </button>

          <button
            type="button"
            onClick={
              onMyBookings
            }
          >
            🎟 My Bookings
          </button>

          <button
            type="button"
            onClick={
              handleHome
            }
          >
            ← Back to Home
          </button>

        </div>

      </main>

    </div>
  );
}

export default Ticket;