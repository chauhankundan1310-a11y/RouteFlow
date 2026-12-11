import { useState } from "react";
import docketTrackIcon from "../assets/DocketTrack.png";
import "./DocketTrack.css";

const detailFields = [
  { label: "Docket Number", key: "docketNumber" },
  { label: "Docket Date", key: "docketDate" },
  { label: "Consignor Name", key: "consignorName" },
  { label: "Consignee Name", key: "consigneeName" },
  { label: "Total Packages", key: "totalPackages" },
  { label: "Weight", key: "weight" },
];

function DocketTrack({ dockets }) {
  const [docketNumber, setDocketNumber] = useState("");
  const [trackedDocket, setTrackedDocket] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = (e) => {
    e.preventDefault();
    const found = dockets.find(
      (docket) =>
        docket.docketNumber.toLowerCase() === docketNumber.trim().toLowerCase()
    );

    if (found) {
      setTrackedDocket(found);
      setError("");
    } else {
      setTrackedDocket(null);
      setError("Docket not found. Please enter a valid docket number.");
    }
  };

  const handleBack = () => {
    setTrackedDocket(null);
    setDocketNumber("");
    setError("");
  };

  if (trackedDocket) {
    return (
      <div className="dockettrack-page">

        <div className="track-navbar">
          <button className="back-btn" onClick={handleBack}>
            Back
          </button>
        </div>

        <div className="track-detail">
          <div className="detail-header">
            <h2>{trackedDocket.docketNumber}</h2>
          </div>

          <div className="detail-grid">
            {detailFields.map((field) => (
              <div className="detail-item" key={field.key}>
                <label>{field.label}</label>
                <input type="text" value={trackedDocket[field.key]} readOnly />
              </div>
            ))}
          </div>

          {trackedDocket.history?.length > 0 && (
            <div className="history-section">
              <h3>History</h3>
              <ul className="history-list">
                {trackedDocket.history.map((entry, index) => (
                  <li key={index} className="history-item">
                    <span className="history-time">{entry.changedAt}</span>
                    <span className="history-text">
                      {entry.field}: {entry.oldValue} → {entry.newValue}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

      </div>
    );
  }

  return (
    <div className="dockettrack-page">

      <div className="track-navbar">
        <div className="track-title">
          <span className="track-title-icon">
            <img src={docketTrackIcon} alt="" />
          </span>
          <div>
            <h1>DocketTrack</h1>
            <p>Track your docket status and history</p>
          </div>
        </div>
      </div>

      <form className="track-search-bar" onSubmit={handleTrack}>
        <input
          type="text"
          placeholder="Enter docket number"
          className="track-search"
          value={docketNumber}
          onChange={(e) => setDocketNumber(e.target.value)}
          required
        />
        <button type="submit" className="track-btn">
          Track
        </button>
      </form>

      {error && <p className="track-error">{error}</p>}

    </div>
  );
}

export default DocketTrack;
