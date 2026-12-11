import { useState } from "react";
import riseTicketIcon from "../assets/RiseTicket.png";
import "./RaiseTicket.css";

const actions = [
  { key: "docket", label: "Docket Delete", placeholder: "Enter docket number" },
  { key: "loadingsheet", label: "Loading Sheet Delete", placeholder: "Enter loading sheet number" },
  { key: "route", label: "Route Delete", placeholder: "Enter vehicle number" },
];

function RaiseTicket({
  dockets,
  setDockets,
  routes,
  setRoutes,
  loadingSheets,
  setLoadingSheets,
  setInTransit,
  setDelivered,
}) {
  const [action, setAction] = useState("");
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const selectedAction = actions.find((item) => item.key === action);

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
  };

  const handleDeleteSubmit = (e) => {
    e.preventDefault();
    handleDelete();
  };

  const handleDelete = () => {
    const input = value.trim();
    if (!action) {
      showMessage("Please select an action.", "error");
      return;
    }
    if (!input) {
      showMessage("Please enter a value.", "error");
      return;
    }

    const lower = input.toLowerCase();

    if (action === "docket") {
      const exists = dockets.some(
        (d) => String(d.docketNumber).toLowerCase() === lower
      );
      if (!exists) {
        showMessage(`Docket ${input} not found.`, "error");
        return;
      }
      if (!window.confirm(`Delete docket ${input}? This cannot be undone.`)) return;
      setDockets((prev) =>
        prev.filter((d) => String(d.docketNumber).toLowerCase() !== lower)
      );
      showMessage(`Docket ${input} deleted successfully.`, "success");
    }

    if (action === "loadingsheet") {
      const exists = loadingSheets.some(
        (s) => String(s.sheetNo).toLowerCase() === lower
      );
      if (!exists) {
        showMessage(`Loading sheet ${input} not found.`, "error");
        return;
      }
      if (!window.confirm(`Delete loading sheet ${input}? This cannot be undone.`)) return;
      setLoadingSheets((prev) =>
        prev.filter((s) => String(s.sheetNo).toLowerCase() !== lower)
      );
      setInTransit((prev) =>
        prev.filter((v) => String(v.sheetNo).toLowerCase() !== lower)
      );
      setDelivered((prev) =>
        prev.filter((v) => String(v.sheetNo).toLowerCase() !== lower)
      );
      showMessage(`Loading sheet ${input} deleted successfully.`, "success");
    }

    if (action === "route") {
      const exists = routes.some(
        (r) => String(r.vehicleNumber).toLowerCase() === lower
      );
      if (!exists) {
        showMessage(`Vehicle ${input} not found in routes.`, "error");
        return;
      }
      if (!window.confirm(`Delete route for vehicle ${input}? This cannot be undone.`)) return;
      setRoutes((prev) =>
        prev.filter((r) => String(r.vehicleNumber).toLowerCase() !== lower)
      );
      showMessage(`Route for vehicle ${input} deleted successfully.`, "success");
    }

    setValue("");
  };

  return (
    <div className="raiseticket-page">

      <div className="raiseticket-navbar">
        <div className="ticket-title">
          <span className="ticket-title-icon">
            <img src={riseTicketIcon} alt="" />
          </span>
          <div>
            <h1>Raise Ticket</h1>
            <p>Delete dockets, routes or loading sheets</p>
          </div>
        </div>
      </div>

      <form className="ticket-search-bar" onSubmit={handleDeleteSubmit}>
        <select
          className="ticket-action"
          value={action}
          onChange={(e) => {
            setAction(e.target.value);
            setValue("");
            setMessage("");
          }}
          required
        >
          <option value="">Select Action</option>
          {actions.map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </select>

        <input
          type="text"
          className="ticket-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={selectedAction ? selectedAction.placeholder : "Select action first"}
          disabled={!selectedAction}
          autoComplete="off"
        />

        <button type="submit" className="ticket-delete-btn">
          Delete
        </button>
      </form>

      {message && (
        <p className={`ticket-message ${messageType}`}>{message}</p>
      )}

    </div>
  );
}

export default RaiseTicket;
