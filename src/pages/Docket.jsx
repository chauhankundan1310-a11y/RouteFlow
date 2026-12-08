import { useState } from "react";
import DocketEntry from "./DocketEntry";
import "./Docket.css";

function Docket() {
  const [showEntry, setShowEntry] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [dockets, setDockets] = useState([]);

  const handleCreate = (newDocket) => {
    setDockets((prev) => [newDocket, ...prev]);
    setShowEntry(false);
  };

  const handleUpdate = (updatedDocket) => {
    setDockets((prev) =>
      prev.map((docket, index) =>
        index === editingIndex ? updatedDocket : docket
      )
    );
    setEditingIndex(null);
  };

  if (showEntry) {
    return (
      <DocketEntry
        onCancel={() => setShowEntry(false)}
        onSubmit={handleCreate}
      />
    );
  }

  if (editingIndex !== null) {
    return (
      <DocketEntry
        docket={dockets[editingIndex]}
        onCancel={() => setEditingIndex(null)}
        onSubmit={handleUpdate}
      />
    );
  }

  return (
    <div className="docket-page">

      <div className="docket-navbar">

        <div className="docket-actions">
          <input
            type="text"
            placeholder="Search docket"
            className="docket-search"
          />
          <button className="create-btn" onClick={() => setShowEntry(true)}>
            Create
          </button>
        </div>
      </div>

      <table className="docket-table">
        <thead>
          <tr>
            <th>Docket Number</th>
            <th>Docket Date</th>
            <th>Consignor Name</th>
            <th>Consignee Name</th>
            <th>Total Packages</th>
            <th>Weight</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {dockets.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty-row">
                No dockets found. Click Create to add one.
              </td>
            </tr>
          ) : (
            dockets.map((docket, index) => (
            <tr key={docket.docketNumber}>
              <td>{docket.docketNumber}</td>
              <td>{docket.docketDate}</td>
              <td>{docket.consignorName}</td>
              <td>{docket.consigneeName}</td>
              <td>{docket.totalPackages}</td>
              <td>{docket.weight}</td>
              <td>
                <button
                  className="action-btn"
                  onClick={() => setEditingIndex(index)}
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

export default Docket;
