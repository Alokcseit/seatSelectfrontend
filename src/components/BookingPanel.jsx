
import { useState } from "react";

export default function BookingPanel({
  seats,
  selected,
  onClearSeat,
  onConfirm,
  loading,
  confirmed,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const selectedSeats = seats.filter((s) => selected.has(s.id));
  const total = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email";
    if (selectedSeats.length === 0) e.seats = "Select at least one seat";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) return setErrors(e);
    setErrors({});
    onConfirm({ customerName: name, customerEmail: email });
  };

  if (confirmed) {
    return (
      <aside className="booking-panel booking-panel--success">
        <div className="success-icon">✓</div>
        <h2>Booking Confirmed!</h2>
        <p className="booking-id">ID: {confirmed.id}</p>
        <p>{confirmed.customerName}</p>
        <p className="muted">{confirmed.customerEmail}</p>
        <div className="confirmed-seats">
          {confirmed.seatIds.map((id) => (
            <span key={id} className="badge">{id}</span>
          ))}
        </div>
        <button className="btn btn--outline" onClick={() => window.location.reload()}>
          Book More
        </button>
      </aside>
    );
  }

  return (
    <aside className="booking-panel">
      <h2 className="panel-title">Your Selection</h2>

      {selectedSeats.length === 0 ? (
        <p className="muted panel-empty">Click on seats to select them.</p>
      ) : (
        <ul className="selected-list">
          {selectedSeats.map((s) => (
            <li key={s.id} className="selected-item">
              <div>
                <span className="seat-id">{s.id}</span>
                <span className="seat-cat">{s.category}</span>
              </div>
              <div className="selected-item__right">
                <span className="seat-price">₹{s.price}</span>
                <button
                  className="remove-btn"
                  onClick={() => onClearSeat(s.id)}
                  aria-label={`Remove ${s.id}`}
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {errors.seats && <p className="field-error">{errors.seats}</p>}

      <div className="total-row">
        <span>Total</span>
        <span className="total-amount">₹{total.toLocaleString()}</span>
      </div>

      <hr className="divider" />

      <h3 className="section-label">Your Details</h3>

      <label className="field-label">
        Full Name
        <input
          className={`field-input ${errors.name ? "field-input--error" : ""}`}
          type="text"
          placeholder="Jane Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </label>

      <label className="field-label">
        Email Address
        <input
          className={`field-input ${errors.email ? "field-input--error" : ""}`}
          type="email"
          placeholder="jane@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </label>

      <button
        className="btn btn--primary"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Processing…" : `Confirm Booking — ₹${total.toLocaleString()}`}
      </button>
    </aside>
  );
}