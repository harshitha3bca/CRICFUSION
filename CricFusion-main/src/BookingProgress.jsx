import React from "react";
import "./BookingProgress.css";

const STEPS = [
  { id: 1, label: "Select Match" },
  { id: 2, label: "Select Seats" },
  { id: 3, label: "Book Parking" },
  { id: 4, label: "Make Payment" },
  { id: 5, label: "Get Your Ticket" },
];

function BookingProgress({
  currentPage,
  bookingData,
}) {
  const activeStep = {
    stadium: 2,
    seats: 2,
    parking: 3,
    payment: 4,
    ticket: 5,
  }[currentPage] || 1;

  const parkingData =
    bookingData?.parking ||
    bookingData?.parkingSlot ||
    bookingData?.selectedParking ||
    bookingData?.parkingData ||
    null;

  const parkingSlot =
    parkingData?.slot &&
    typeof parkingData.slot === "object"
      ? parkingData.slot
      : parkingData;

  const hasParking = Boolean(
    parkingData &&
    (
      parkingData?.slotId ||
      parkingData?._id ||
      parkingData?.id ||
      parkingData?.parkingId ||
      parkingData?.parkingSlotId ||
      parkingSlot?.slotNumber ||
      parkingSlot?.number ||
      parkingSlot?.slotNo ||
      parkingSlot?.parkingSlotNumber
    )
  );

  const parkingWasSkipped =
    ["payment", "ticket"].includes(currentPage) &&
    !hasParking;

  return (
    <aside
      className="booking-progress"
      aria-label="Booking progress"
    >
      <div className="booking-progress-heading">
        <span>YOUR BOOKING</span>
        <strong>Progress</strong>
      </div>

      <div className="booking-progress-list">
        {STEPS.map((step) => {
          const isCompleted =
            currentPage === "ticket" ||
            step.id < activeStep;

          const isActive =
            step.id === activeStep &&
            currentPage !== "ticket";

          const isSkipped =
            step.id === 3 &&
            parkingWasSkipped;

          return (
            <div
              className={[
                "booking-progress-step",
                isCompleted
                  ? "is-completed"
                  : "",
                isActive
                  ? "is-active"
                  : "",
                isSkipped
                  ? "is-skipped"
                  : "",
              ]
                .filter(Boolean)
                .join(" ")}
              key={step.id}
            >
              <div className="booking-progress-marker">
                {isCompleted ? (
                  <span aria-label="Completed">
                    ✓
                  </span>
                ) : (
                  step.id
                )}
              </div>

              <div className="booking-progress-step-text">
                <span>{step.label}</span>

                {isActive && (
                  <small>In progress</small>
                )}

                {isSkipped && (
                  <small>Skipped</small>
                )}

                {isCompleted && !isSkipped && (
                  <small>Completed</small>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

export default BookingProgress;