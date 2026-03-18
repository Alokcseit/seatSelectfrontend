import "./styles/global.css";
import SeatMap from "./components/SeatMap";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>🎭 SeatSelect</h1>
        <span className="subtitle">Grand Theatre — Evening Show</span>
      </header>
      <main className="app-main">
        <SeatMap />
      </main>
    </>
  );
}