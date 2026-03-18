

export default function Seat({ seat, isSelected, onToggle }) {
  const isBooked = seat.status === "booked";
  const isReserved = seat.status === "reserved";
  const isDisabled = isBooked || isReserved;

  const handleClick = () => {
    if (!isDisabled) onToggle(seat.id);
  };

  let stateClass = "seat--available";
  if (isBooked) stateClass = "seat--booked";
  else if (isReserved) stateClass = "seat--reserved";
  else if (isSelected) stateClass = "seat--selected";

  return (
    <button
      className={`seat ${stateClass}`}
      onClick={handleClick}
      disabled={isDisabled}
      title={
        isDisabled
          ? `${seat.id} — ${seat.status}`
          : `${seat.id} — ${seat.category} — ₹${seat.price}`
      }
      aria-label={`Seat ${seat.id}, ${seat.status}`}
      aria-pressed={isSelected}
    >
      <span className="seat__label">{seat.number}</span>
    </button>
  );
}