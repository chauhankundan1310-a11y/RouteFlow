import { useState } from "react";
import "./Deliveries.css";

function Deliveries({
  loadingSheets = [],
  inTransit = [],
  setInTransit,
  delivered = [],
  setDelivered,
}) {
  const [sheetNumber, setSheetNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const sheet = loadingSheets.find(
      (item) => item.sheetNo.toLowerCase() === sheetNumber.trim().toLowerCase()
    );

    if (!sheet) {
      setMessage("Loading sheet not found. Enter a valid sheet number.");
      return;
    }

    const vehicle = {
      sheetNo: sheet.sheetNo,
      vehicleNumber: sheet.vehicleNumber,
      driverName: sheet.driverName,
      driverNumber: sheet.driverNumber,
      route: sheet.route,
    };

    setInTransit((prev) =>
      prev.some((v) => v.sheetNo === vehicle.sheetNo)
        ? prev
        : [...prev, vehicle]
    );
    setSheetNumber("");
    setMessage("");
  };

  const handleDelivered = (vehicle) => {
    setInTransit((prev) => prev.filter((v) => v.sheetNo !== vehicle.sheetNo));
    setDelivered((prev) => [
      ...prev,
      { ...vehicle, deliveredDate: new Date().toLocaleDateString("en-GB") },
    ]);
  };

  return (
    <div className="deliveries-page">

      <form className="delivery-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter loading sheet number (e.g. LS0001)"
          value={sheetNumber}
          onChange={(e) => setSheetNumber(e.target.value)}
          required
        />
        <button type="submit" className="dispatch-btn">
          Dispatch
        </button>
      </form>

      {message && <p className="delivery-error">{message}</p>}

      <h2 className="section-title">Vehicles In Transit</h2>

      <table className="deliveries-table">
        <thead>
          <tr>
            <th>Sheet No</th>
            <th>Vehicle Number</th>
            <th>Driver Name</th>
            <th>Driver Number</th>
            <th>Route</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {inTransit.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty-row">
                No vehicles in transit. Enter a loading sheet number to dispatch.
              </td>
            </tr>
          ) : (
            inTransit.map((vehicle) => (
              <tr key={vehicle.sheetNo}>
                <td>{vehicle.sheetNo}</td>
                <td>{vehicle.vehicleNumber}</td>
                <td>{vehicle.driverName}</td>
                <td>{vehicle.driverNumber}</td>
                <td>{vehicle.route}</td>
                <td>
                  <span className="transit-badge">In Transit</span>
                </td>
                <td>
                  <button
                    className="delivered-btn"
                    onClick={() => handleDelivered(vehicle)}
                  >
                    Mark Delivered
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <h2 className="section-title">Delivered</h2>

      <table className="deliveries-table">
        <thead>
          <tr>
            <th>Sheet No</th>
            <th>Vehicle Number</th>
            <th>Driver Name</th>
            <th>Driver Number</th>
            <th>Route</th>
            <th>Delivered Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {delivered.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty-row">
                No deliveries yet.
              </td>
            </tr>
          ) : (
            delivered.map((vehicle) => (
              <tr key={vehicle.sheetNo}>
                <td>{vehicle.sheetNo}</td>
                <td>{vehicle.vehicleNumber}</td>
                <td>{vehicle.driverName}</td>
                <td>{vehicle.driverNumber}</td>
                <td>{vehicle.route}</td>
                <td>{vehicle.deliveredDate}</td>
                <td>
                  <span className="delivered-badge">Delivered</span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Deliveries;
