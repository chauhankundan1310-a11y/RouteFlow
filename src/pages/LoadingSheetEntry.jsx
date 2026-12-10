import { useRef, useState } from "react";
import "./LoadingSheetEntry.css";

function LoadingSheetEntry({ sheet, routes = [], onCancel, onSubmit }) {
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
    onSubmit({
      vehicleNumber: formData.get("vehicleNumber"),
      driverName: formData.get("driverName"),
      driverNumber: formData.get("driverNumber"),
      route: formData.get("route"),
      docketNumbers: formData
        .get("docketNumber")
        .split(/[,\n\t;]+/)
        .map((num) => num.trim())
        .filter(Boolean),
    });
  };

  return (
    <div className="lsentry-page">

      <div className="entry-navbar">
        <h1>{isEdit ? "Edit Loading Sheet" : "Create Loading Sheet"}</h1>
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
              rows="3"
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
