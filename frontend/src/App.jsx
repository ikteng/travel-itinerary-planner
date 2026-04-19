import { useState } from "react";
import "./App.css";

// MUI ICONS
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import MapIcon from "@mui/icons-material/Map";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PlaceIcon from "@mui/icons-material/Place";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

function App() {
  const [city, setCity] = useState("");
  const [days, setDays] = useState(1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const planTrip = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city,
          days: Number(days),
        }),
      });

      const data = await res.json();
      setResult(data);

      const firstDay = Object.keys(data)[0];
      setSelectedDay(firstDay);
    } catch (error) {
      setResult({ error: "Failed to fetch backend" });
    }

    setLoading(false);
  };

  const increaseDays = () => {
    setDays((prev) => Math.min(prev + 1, 14));
  };

  const decreaseDays = () => {
    setDays((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className={`app-container ${darkMode ? "dark" : "light"}`}>

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">
          <FlightTakeoffIcon style={{ marginRight: 6 }} />
          Trip Planner
        </div>

        <div className="controls">
          <input
            placeholder="City (Tokyo)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          {/* STEP COUNTER */}
          <div className="stepper">
            <button type="button" onClick={decreaseDays} className="step-btn">
              <RemoveIcon fontSize="small" />
            </button>

            <div className="step-value">
              {days} day{days !== 1 ? "s" : ""}
            </div>

            <button type="button" onClick={increaseDays} className="step-btn">
              <AddIcon fontSize="small" />
            </button>
          </div>

          {/* PRIMARY BUTTONS */}
          <button
            type="button"
            className="btn-primary"
            onClick={planTrip}
          >
            {loading ? "Planning..." : "Generate"}
          </button>

          <button
            type="button"
            className="btn-primary"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? (
              <>
                <WbSunnyIcon style={{ fontSize: 18, marginRight: 5 }} />
                Light
              </>
            ) : (
              <>
                <DarkModeIcon style={{ fontSize: 18, marginRight: 5 }} />
                Dark
              </>
            )}
          </button>
        </div>
      </div>

      {/* BODY */}
      <div className="body">

        {/* SIDEBAR */}
        <div className="sidebar">
          <h3>
            <CalendarMonthIcon style={{ fontSize: 18, marginRight: 6 }} />
            Itinerary Days
          </h3>

          {!result && <p className="muted">No trip yet</p>}

          {result && !result.error && (
            <div className="day-list">
              {Object.keys(result).map((day) => (
                <div
                  key={day}
                  className={`day-item ${selectedDay === day ? "active" : ""}`}
                  onClick={() => setSelectedDay(day)}
                >
                  <MapIcon style={{ fontSize: 16 }} />
                  {day}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MAIN */}
        <div className="main">

          {!result && (
            <div className="empty">
              <h2>Plan your trip ✈️</h2>
              <p>Enter a city and days to generate itinerary</p>
            </div>
          )}

          {result?.error && (
            <div className="error">{result.error}</div>
          )}

          {result && selectedDay && result[selectedDay] && (
            <div>
              <h2>{selectedDay}</h2>

              <div className="cards">
                {result[selectedDay].map((place, i) => (
                  <div className="place-card" key={i}>
                    <PlaceIcon className="icon" />
                    <div>
                      <h3>{place}</h3>
                      <p>Recommended stop</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default App;