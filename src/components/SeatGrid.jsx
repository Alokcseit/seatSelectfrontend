

import Seat from "./Seat";

export default function SeatGrid({ seats, selected, onToggle }) {
  const rowMap = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});

  const rows = Object.keys(rowMap).sort();

  return (
    <div className="seat-grid">
      {rows.map((row) => (
        <div key={row} className="seat-row">
          <span className="seat-row__label">{row}</span>
          <div className="seat-row__seats">
            {rowMap[row].map((seat) => (
              <Seat
                key={seat.id}
                seat={seat}
                isSelected={selected.has(seat.id)}
                onToggle={onToggle}
              />
            ))}
          </div>
          <span className="seat-row__label">{row}</span>
        </div>
      ))}
    </div>
  );
}