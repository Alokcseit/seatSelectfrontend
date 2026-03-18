
const items = [
  { label: "Available", className: "seat--available" },
  { label: "Selected", className: "seat--selected" },
  { label: "Booked", className: "seat--booked" },
  { label: "Reserved", className: "seat--reserved" },
];

export default function Legend() {
  return (
    <div className="legend">
      {items.map(({ label, className }) => (
        <div key={label} className="legend__item">
          <span className={`legend__swatch seat ${className}`} />
          <span className="legend__text">{label}</span>
        </div>
      ))}
    </div>
  );
}