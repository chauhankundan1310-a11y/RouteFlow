import { useState } from "react";
import LoadingSheetEntry from "./LoadingSheetEntry";
import loadingSheetIcon from "../assets/Loadingsheet.png";
import "./LoadingSheet.css";

function LoadingSheet({
  dockets = [],
  routes = [],
  loadingSheets = [],
  setLoadingSheets,
  delivered = [],
}) {
  const [showEntry, setShowEntry] = useState(false);
  const [editingSheet, setEditingSheet] = useState(null);
  const [sheet, setSheet] = useState(null);

  const resolveDockets = (docketNumbers) =>
    docketNumbers.map((docketNumber) => {
      const found = dockets.find(
        (docket) =>
          docket.docketNumber.toLowerCase() === docketNumber.toLowerCase()
      );
      return { docketNumber, details: found || null };
    });

  const handleSubmit = (data) => {
    const sheetNo = `LS${String(loadingSheets.length + 1).padStart(4, "0")}`;
    const newSheet = {
      sheetNo,
      ...data,
      docketDetails: resolveDockets(data.docketNumbers),
      date: new Date().toLocaleDateString("en-GB"),
    };

    setLoadingSheets((prev) => [...prev, newSheet]);
    setSheet(newSheet);
    setShowEntry(false);
  };

  const handleUpdate = (data) => {
    const updatedSheet = {
      ...editingSheet,
      ...data,
      docketDetails: resolveDockets(data.docketNumbers),
    };

    setLoadingSheets((prev) =>
      prev.map((item) =>
        item.sheetNo === editingSheet.sheetNo ? updatedSheet : item
      )
    );
    setSheet(updatedSheet);
    setEditingSheet(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const deliveredSheetNos = new Set(
    delivered.map((vehicle) => vehicle.sheetNo)
  );

  const isDelivered = (sheetNo) => deliveredSheetNos.has(sheetNo);

  const handleEdit = (item) => {
    if (isDelivered(item.sheetNo)) {
      alert(`Loading sheet ${item.sheetNo} is already delivered and cannot be edited.`);
      return;
    }
    setEditingSheet(item);
  };

  const totalPackages = sheet
    ? sheet.docketDetails.reduce(
        (sum, docket) => sum + (docket.details?.totalPackages || 0),
        0
      )
    : 0;
  const totalWeight = sheet
    ? sheet.docketDetails.reduce((sum, docket) => {
        const weight = parseFloat(docket.details?.weight);
        return sum + (isNaN(weight) ? 0 : weight);
      }, 0)
    : 0;

  if (showEntry) {
    return (
      <LoadingSheetEntry
        dockets={dockets}
        routes={routes}
        loadingSheets={loadingSheets}
        onCancel={() => setShowEntry(false)}
        onSubmit={handleSubmit}
      />
    );
  }

  if (editingSheet) {
    return (
      <LoadingSheetEntry
        sheet={editingSheet}
        dockets={dockets}
        routes={routes}
        loadingSheets={loadingSheets}
        onCancel={() => setEditingSheet(null)}
        onSubmit={handleUpdate}
      />
    );
  }

  if (sheet) {
    return (
      <div className="loadingsheet-page">

        <div className="sheet-navbar no-print">
          <button className="back-btn" onClick={() => setSheet(null)}>
            Back
          </button>
          <button className="print-btn" onClick={handlePrint}>
            🖨 Print
          </button>
        </div>

        <div className="loading-sheet">
          <div className="sheet-header">
            <h1>Loading Sheet</h1>
            <p>
              Sheet No: {sheet.sheetNo} &nbsp;|&nbsp; Date: {sheet.date}
            </p>
          </div>

          <table className="sheet-table info-table">
            <tbody>
              <tr>
                <th>Vehicle Number</th>
                <td>{sheet.vehicleNumber}</td>
              </tr>
              <tr>
                <th>Driver Name</th>
                <td>{sheet.driverName}</td>
              </tr>
              <tr>
                <th>Driver Number</th>
                <td>{sheet.driverNumber}</td>
              </tr>
              <tr>
                <th>Route</th>
                <td>{sheet.route}</td>
              </tr>
            </tbody>
          </table>

          <h2 className="dockets-heading">Docket Details</h2>
          <div className="sheet-table-wrap">
            <table className="sheet-table dockets-table">
              <thead>
                <tr>
                  <th>Docket Number</th>
                  <th>Docket Date</th>
                  <th>Consignor Name</th>
                  <th>Consignee Name</th>
                  <th>Total Packages</th>
                  <th>Weight</th>
                </tr>
              </thead>
              <tbody>
                {sheet.docketDetails.map((docket) => (
                  <tr key={docket.docketNumber}>
                    <td className="docket-number">
                      {docket.docketNumber}
                      {!docket.details && (
                        <span className="not-found"> (not found)</span>
                      )}
                    </td>
                    <td>{docket.details?.docketDate || "-"}</td>
                    <td>{docket.details?.consignorName || "-"}</td>
                    <td>{docket.details?.consigneeName || "-"}</td>
                    <td>{docket.details?.totalPackages ?? "-"}</td>
                    <td>{docket.details?.weight || "-"}</td>
                  </tr>
                ))}
                <tr className="total-row">
                  <th colSpan="4">Total</th>
                  <td>{totalPackages}</td>
                  <td>{totalWeight} kg</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="sheet-footer">
            <p>Authorized Signature: ____________________</p>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="loadingsheet-page">

      <div className="ls-navbar">
        <div className="ls-title">
          <span className="ls-title-icon">
            <img src={loadingSheetIcon} alt="" />
          </span>
          <div>
            <h1>Loading Sheet</h1>
            <p>Create and manage loading sheets</p>
          </div>
        </div>
        <button className="create-ls-btn" onClick={() => setShowEntry(true)}>
          Create Loading Sheet
        </button>
      </div>

      <table className="sheets-table">
        <thead>
          <tr>
            <th>Sheet No</th>
            <th>Date</th>
            <th>Vehicle Number</th>
            <th>Driver Name</th>
            <th>Driver Number</th>
            <th>Route</th>
            <th>Dockets</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {loadingSheets.length === 0 ? (
            <tr>
              <td colSpan="8" className="empty-row">
                No loading sheets found. Click Create Loading Sheet to add one.
              </td>
            </tr>
          ) : (
            loadingSheets.map((item) => (
              <tr key={item.sheetNo}>
                <td className="sheet-number">{item.sheetNo}</td>
                <td>{item.date}</td>
                <td>{item.vehicleNumber}</td>
                <td>{item.driverName}</td>
                <td>{item.driverNumber}</td>
                <td>{item.route}</td>
                <td>{item.docketDetails.length}</td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => setSheet(item)}
                  >
                    View
                  </button>
                  <button
                    className="edit-btn"
                    disabled={isDelivered(item.sheetNo)}
                    title={
                      isDelivered(item.sheetNo)
                        ? "Delivered sheets cannot be edited"
                        : ""
                    }
                    onClick={() => handleEdit(item)}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default LoadingSheet;
