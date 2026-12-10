import { useEffect, useRef, useState } from "react";
import * as XLSX from "xlsx";
import DatePicker from "../components/DatePicker";
import "./Reports.css";

function Reports({ dockets }) {
  const [consignorNames, setConsignorNames] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showCustomers, setShowCustomers] = useState(false);
  const dropdownRef = useRef(null);

  const customerNames = [...new Set(dockets.map((d) => d.consignorName))].sort();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowCustomers(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleCustomer = (name) => {
    setConsignorNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    );
  };

  const selectAllCustomers = () => setConsignorNames([]);

  const filteredDockets = dockets.filter((docket) => {
    const matchesName =
      consignorNames.length === 0 || consignorNames.includes(docket.consignorName);
    const matchesStart = !startDate || docket.docketDate >= startDate;
    const matchesEnd = !endDate || docket.docketDate <= endDate;
    return matchesName && matchesStart && matchesEnd;
  });

  const handleDownloadExcel = () => {
    const rows = filteredDockets.map((docket) => ({
      "Docket Number": docket.docketNumber,
      "Docket Date": docket.docketDate,
      "Consignor Name": docket.consignorName,
      "Consignee Name": docket.consigneeName,
      "Total Packages": docket.totalPackages,
      Weight: docket.weight,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
    XLSX.writeFile(workbook, "RouteFlow_Reports.xlsx");
  };

  return (
    <div className="reports-page">

      <div className="reports-filters">
        <div className="filter-group customer-dropdown" ref={dropdownRef}>
          <label>Customer Name</label>
          <button
            type="button"
            className="customer-toggle"
            onClick={() => setShowCustomers((prev) => !prev)}
          >
            {consignorNames.length === 0
              ? "All Customers"
              : `${consignorNames.length} selected`}
            <span className="dropdown-arrow">▾</span>
          </button>

          {showCustomers && (
            <div className="customer-panel">
              <label className="customer-all">
                <input
                  type="checkbox"
                  checked={consignorNames.length === 0}
                  onChange={selectAllCustomers}
                />
                All Customers
              </label>
              {customerNames.map((name) => (
                <label key={name} className="customer-item">
                  <input
                    type="checkbox"
                    checked={consignorNames.includes(name)}
                    onChange={() => toggleCustomer(name)}
                  />
                  {name}
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="filter-group">
          <label>Start Date</label>
          <DatePicker value={startDate} onChange={setStartDate} />
        </div>

        <div className="filter-group">
          <label>End Date</label>
          <DatePicker value={endDate} onChange={setEndDate} />
        </div>

        <button
          type="button"
          className="download-btn"
          onClick={handleDownloadExcel}
        >
          ⬇ Download Excel
        </button>
      </div>

      <table className="reports-table">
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
          {filteredDockets.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-row">
                No dockets found for the selected filters.
              </td>
            </tr>
          ) : (
            filteredDockets.map((docket) => (
              <tr key={docket.docketNumber}>
                <td>{docket.docketNumber}</td>
                <td>{docket.docketDate}</td>
                <td>{docket.consignorName}</td>
                <td>{docket.consigneeName}</td>
                <td>{docket.totalPackages}</td>
                <td>{docket.weight}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Reports;
