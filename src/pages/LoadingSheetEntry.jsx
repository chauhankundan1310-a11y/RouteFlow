import { useRef, useState } from "react";
import loadingSheetIcon from "../assets/Loadingsheet.png";
import "./LoadingSheetEntry.css";

function LoadingSheetEntry({ sheet, dockets = [], routes = [], loadingSheets = [], onCancel, onSubmit }) {
  const isEdit = Boolean(sheet);
  const [selectedVehicle, setSelectedVehicle] = useState(sheet?.vehicleNumber || "");

  const driverNameRef = useRef(null);
  const driverNumberRef = useRef(null);
  const routeRef = useRef(null);

  const vehicles = [...new Map(routes.map((r) => [r.vehicleNumber, r])).values()];
  const vehicleOptions = vehicles.some((v) => v.vehicleNumber === selectedVehicle)
    ? vehicles
    : [
        ...vehicles,
        ...(selectedVehicle
          ? [{ vehicleNumber: selectedVehicle, driverName: sheet?.driverName, driverContact: sheet?.driverNumber, from: "", to: sheet?.route }]
          : []),
      ];

  const handleVehicleChange = (e) => {
    const vehicleNumber = e.target.value;
    setSelectedVehicle(vehicleNumber);
    const vehicle = vehicles.find((v) => v.vehicleNumber === vehicleNumber);
    if (vehicle) {
      if (driverNameRef.current) driverNameRef.current.value = vehicle.driverName || "";
      if (driverNumberRef.current) driverNumberRef.current.value = vehicle.driverContact || "";
      if (routeRef.current) routeRef.current.value = `${vehicle.from} → ${vehicle.to}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const docketNumbers = formData
      .get("docketNumber")
      .split(/[,\n\t;]+/)
      .map((num) => num.trim())
      .filter(Boolean);

    const existingDockets = new Set(
      dockets.map((d) => String(d.docketNumber).toLowerCase())
    );
    (sheet?.docketDetails || []).forEach((d) =>
      existingDockets.add(String(d.docketNumber).toLowerCase())
    );
    const unknown = docketNumbers.filter(
      (num) => !existingDockets.has(num.toLowerCase())
    );
    if (unknown.length > 0) {
      alert(
        `Docket number(s) not found. Create them on the Docket page first: ${unknown.join(", ")}`
      );
      return;
    }

    const lowered = docketNumbers.map((num) => num.toLowerCase());
    if (new Set(lowered).size !== lowered.length) {
      alert("Duplicate docket numbers entered. Each docket can only be added once.");
      return;
    }

    const usedNumbers = new Set(
      loadingSheets
        .filter((item) => item.sheetNo !== sheet?.sheetNo)
        .flatMap((item) =>
          item.docketDetails.map((d) => String(d.docketNumber).toLowerCase())
        )
    );
    const duplicates = docketNumbers.filter((num) =>
      usedNumbers.has(num.toLowerCase())
    );

    if (duplicates.length > 0) {
      alert(
        `Docket number(s) already used in another loading sheet: ${duplicates.join(", ")}`
      );
      return;
    }

    onSubmit({
      vehicleNumber: formData.get("vehicleNumber"),
      driverName: formData.get("driverName"),
      driverNumber: formData.get("driverNumber"),
      route: formData.get("route"),
      docketNumbers,
    });
  };

  return (
    <div className="lsentry-page">

      <div className="entry-navbar">
        <div className="lsentry-title">
          <span className="lsentry-title-icon">
            <img src={loadingSheetIcon} alt="" />
          </span>
          <div>
            <h1>{isEdit ? "Edit Loading Sheet" : "Create Loading Sheet"}</h1>
            <p>{isEdit ? "Update loading sheet details" : "Fill in the details to create a loading sheet"}</p>
          </div>
        </div>
        <button className="back-btn" onClick={onCancel}>
          Back
        </button>
      </div>

      <form className="entry-form" onSubmit={handleSubmit}>

        <div className="form-row">
          <div className="form-group">
            <label>Vehicle Number</label>
            <select
              name="vehicleNumber"
              value={selectedVehicle}
              onChange={handleVehicleChange}
              required
            >
              <option value="" disabled>
                Select vehicle
              </option>
              {vehicleOptions.map((vehicle) => (
                <option key={vehicle.vehicleNumber} value={vehicle.vehicleNumber}>
                  {vehicle.vehicleNumber}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Driver Name</label>
            <input
              ref={driverNameRef}
              type="text"
              name="driverName"
              placeholder="Enter driver name"
              defaultValue={sheet?.driverName}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Driver Number</label>
            <input
              ref={driverNumberRef}
              type="tel"
              name="driverNumber"
              placeholder="Enter driver contact number"
              defaultValue={sheet?.driverNumber}
              required
            />
          </div>

          <div className="form-group">
            <label>Route</label>
            <input
              ref={routeRef}
              type="text"
              name="route"
              placeholder="Enter route"
              defaultValue={sheet?.route}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Docket Numbers</label>
            <textarea
              name="docketNumber"
              placeholder="Paste or type docket numbers (comma, space or new line separated)"
              rows="2"
              defaultValue={sheet?.docketNumbers?.join(", ")}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="submit-btn">
            {isEdit ? "Update" : "Submit"}
          </button>
        </div>

      </form>

    </div>
  );
}

export default LoadingSheetEntry;
