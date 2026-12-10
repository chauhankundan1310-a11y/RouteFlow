import DatePicker from "../components/DatePicker";
import "./DocketEntry.css";

function DocketEntry({ docket, onCancel, onSubmit }) {
  const isEdit = Boolean(docket);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    if (!formData.get("docketDate")) {
      alert("Please select a docket date.");
      return;
    }
    onSubmit({
      docketNumber: formData.get("docketNumber"),
      docketDate: formData.get("docketDate"),
      consignorName: formData.get("consignorName"),
      consigneeName: formData.get("consigneeName"),
      totalPackages: Number(formData.get("totalPackages")),
      weight: formData.get("weight"),
    });
  };

  return (
    <div className="docketentry-page">

      <div className="entry-navbar">
        <h1>{isEdit ? "Edit Docket" : "Docket Entry"}</h1>
        <button className="back-btn" onClick={onCancel}>
          Back
        </button>
      </div>

      <form className="entry-form" onSubmit={handleSubmit} autoComplete="off">

        <div className="form-row">
          <div className="form-group">
            <label>Docket Number</label>
            <input
              type="text"
              name="docketNumber"
              autoComplete="off"
              placeholder="Enter docket number"
              defaultValue={docket?.docketNumber}
              required
            />
          </div>

          <div className="form-group">
            <label>Docket Date</label>
            <DatePicker name="docketDate" defaultValue={docket?.docketDate} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Consignor Name</label>
            <input
              type="text"
              name="consignorName"
              autoComplete="off"
              placeholder="Enter consignor name"
              defaultValue={docket?.consignorName}
              required
            />
          </div>

          <div className="form-group">
            <label>Consignee Name</label>
            <input
              type="text"
              name="consigneeName"
              autoComplete="off"
              placeholder="Enter consignee name"
              defaultValue={docket?.consigneeName}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Total Packages</label>
            <input
              type="number"
              name="totalPackages"
              autoComplete="off"
              placeholder="Enter total packages"
              min="1"
              defaultValue={docket?.totalPackages}
              required
            />
          </div>

          <div className="form-group">
            <label>Weight</label>
            <input
              type="text"
              name="weight"
              autoComplete="off"
              placeholder="e.g. 45 kg"
              defaultValue={docket?.weight}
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

export default DocketEntry;
