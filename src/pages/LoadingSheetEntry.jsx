import "./LoadingSheetEntry.css";

function LoadingSheetEntry({ sheet, onCancel, onSubmit }) {
  const isEdit = Boolean(sheet);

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
            <input
              type="text"
              name="vehicleNumber"
              placeholder="e.g. MH-12-AB-1234"
              defaultValue={sheet?.vehicleNumber}
              required
            />
          </div>

          <div className="form-group">
            <label>Driver Name</label>
            <input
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
