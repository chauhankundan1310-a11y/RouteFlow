import "./RouteEntry.css";

function RouteEntry({ route, onCancel, onSubmit }) {
  const isEdit = Boolean(route);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    onSubmit({
      from: formData.get("from"),
      to: formData.get("to"),
      vehicleNumber: formData.get("vehicleNumber"),
      driverName: formData.get("driverName"),
      driverContact: formData.get("driverContact"),
      vehicleSize: formData.get("vehicleSize"),
      vehicleCapacity: Number(formData.get("vehicleCapacity")),
    });
  };

  return (
    <div className="routeentry-page">

      <div className="entry-navbar">
        <h1>{isEdit ? "Edit Route" : "Create Route"}</h1>
        <button className="back-btn" onClick={onCancel}>
          Back
        </button>
      </div>

      <form className="entry-form" onSubmit={handleSubmit}>

        <div className="form-row">
          <div className="form-group">
            <label>From</label>
            <input
              type="text"
              name="from"
              placeholder="Enter from location"
              defaultValue={route?.from}
              required
            />
          </div>

          <div className="form-group">
            <label>To</label>
            <input
              type="text"
              name="to"
              placeholder="Enter to location"
              defaultValue={route?.to}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Vehicle Number</label>
            <input
              type="text"
              name="vehicleNumber"
              placeholder="e.g. MH-12-AB-1234"
              defaultValue={route?.vehicleNumber}
              required
            />
          </div>

          <div className="form-group">
            <label>Driver Name</label>
            <input
              type="text"
              name="driverName"
              placeholder="Enter driver name"
              defaultValue={route?.driverName}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Driver Contact Number</label>
            <input
              type="tel"
              name="driverContact"
              placeholder="Enter contact number"
              defaultValue={route?.driverContact}
              required
            />
          </div>

          <div className="form-group">
            <label>Vehicle Size (Feet)</label>
            <input
              type="number"
              name="vehicleSize"
              placeholder="e.g. 14"
              min="1"
              defaultValue={route?.vehicleSize}
              required
            />
          </div>

          <div className="form-group">
            <label>Vehicle Capacity (kg)</label>
            <input
              type="number"
              name="vehicleCapacity"
              placeholder="e.g. 5000"
              min="1"
              defaultValue={route?.vehicleCapacity}
              required
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="submit-btn">
            {isEdit ? "Update" : "Create"}
          </button>
        </div>

      </form>

    </div>
  );
}

export default RouteEntry;
