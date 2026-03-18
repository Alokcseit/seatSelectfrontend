

import { useEffect, useState } from "react";
import { seatsApi, bookingsApi } from "../api/client";
import SeatGrid from "./SeatGrid";
import BookingPanel from "./BookingPanel";
import Legend from "./Legend";

export default function SeatMap() {
  const [seats, setSeats] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  //Fetch seats on mount 
  useEffect(() => {
    (async () => {
      try {
        const res = await seatsApi.getAll();
        setSeats(res.data);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setFetchLoading(false);
      }
    })();
  }, []);

  //  Toggle seat selection
  const handleToggle = (seatId) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(seatId) ? next.delete(seatId) : next.add(seatId);
      return next;
    });
  };

  const handleClearSeat = (seatId) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(seatId);
      return next;
    });
  };

  // Confirm booking
  const handleConfirm = async ({ customerName, customerEmail }) => {
    setBookingLoading(true);
    try {
      const res = await bookingsApi.create({
        seatIds: [...selected],
        customerName,
        customerEmail,
      });
      // Mark seats as booked locally so UI reflects immediately
      setSeats((prev) =>
        prev.map((s) =>
          selected.has(s.id) ? { ...s, status: "booked" } : s
        )
      );
      setSelected(new Set());
      setConfirmed(res.data);
    } catch (err) {
      alert(`Booking failed: ${err.message}`);
    } finally {
      setBookingLoading(false);
    }
  };

  //Stats for header
  const availableCount = seats.filter((s) => s.status === "available").length;
  const bookedCount = seats.filter((s) => s.status === "booked").length;

  if (fetchLoading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading seat map…</p>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className="error-screen">
        <p>⚠️ Failed to load seats: {fetchError}</p>
        <button className="btn btn--outline" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="seatmap-layout">
      {/* Left: Stage + Grid  */}
      <section className="seatmap-left">
        <div className="stats-bar">
          <span className="stat"><strong>{availableCount}</strong> Available</span>
          <span className="stat"><strong>{bookedCount}</strong> Booked</span>
          <span className="stat"><strong>{selected.size}</strong> Selected</span>
        </div>

        <div className="stage">🎭 STAGE</div>

        <SeatGrid seats={seats} selected={selected} onToggle={handleToggle} />

        <Legend />
      </section>

      {/* Right: Booking Panel*/}
      <BookingPanel
        seats={seats}
        selected={selected}
        onClearSeat={handleClearSeat}
        onConfirm={handleConfirm}
        loading={bookingLoading}
        confirmed={confirmed}
      />
    </div>
  );
}