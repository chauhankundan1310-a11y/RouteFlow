import { useState } from "react";
import DocketEntry from "./DocketEntry";
import "./Docket.css";

const historyFields = {
  docketNumber: "Docket Number",
  docketDate: "Docket Date",
  consignorName: "Consignor Name",
  consigneeName: "Consignee Name",
  totalPackages: "Total Packages",
  weight: "Weight",
};

const detailFields = [
  { label: "Docket Number", key: "docketNumber" },
  { label: "Docket Date", key: "docketDate" },
  { label: "Consignor Name", key: "consignorName" },
  { label: "Consignee Name", key: "consigneeName" },
  { label: "Total Packages", key: "totalPackages" },
  { label: "Weight", key: "weight" },
];

function Docket({ dockets, setDockets }) {
  const [showEntry, setShowEntry] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [search, setSearch] = useState("");

  const handleCreate = (newDocket) => {
    const docket = {
      ...newDocket,
      history: [
        {
          field: "Docket",
          oldValue: "-",
          newValue: "Created",
          changedAt: new Date().toLocaleString(),
        },
      ],
    };
    setDockets((prev) => [docket, ...prev]);
    setShowEntry(false);
  };

  const handleUpdate = (updatedDocket) => {
    const oldDocket = dockets[editingIndex];
    const changes = Object.keys(historyFields)
      .filter((key) => String(oldDocket[key]) !== String(updatedDocket[key]))
      .map((key) => ({
        field: historyFields[key],
        oldValue: oldDocket[key],
        newValue: updatedDocket[key],
        changedAt: new Date().toLocaleString(),
      }));

    const docket = {
      ...updatedDocket,
      history: [...(oldDocket.history || []), ...changes],
    };

    setDockets((prev) =>
      prev.map((item, index) => (index === editingIndex ? docket : item))
    );
    setEditingIndex(null);
  };

  const query = search.trim().toLowerCase();
  const filteredDockets = query
    ? dockets.filter((docket) =>
        Object.values(docket).some((value) =>
          String(value).toLowerCase().includes(query)
        )
      )
    : dockets;

  if (showEntry) {
    return (
      <DocketEntry
        dockets={dockets}
        onCancel={() => setShowEntry(false)}
        onSubmit={handleCreate}
      />
    );
  }

  if (editingIndex !== null) {
    return (
      <DocketEntry
        docket={dockets[editingIndex]}
        dockets={dockets}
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="create-btn" onClick={() => setShowEntry(true)}>
            Create
          </button>
        </div>
      </div>

      {query ? (
        filteredDockets.length === 0 ? (
          <p className="no-results">No dockets found for "{search}"</p>
        ) : (
          <div className="docket-results">
            {filteredDockets.map((docket) => (
              <div className="docket-detail" key={docket.docketNumber}>
                <div className="detail-header">
                  <h2>{docket.docketNumber}</h2>
                  <button
                    className="action-btn"
                    onClick={() =>
                      setEditingIndex(dockets.indexOf(docket))
                    }
                  >
                    Edit
                  </button>
                </div>
                <div className="detail-grid">
                  {detailFields.map((field) => (
                    <div className="detail-item" key={field.key}>
                      <label>{field.label}</label>
                      <input type="text" value={docket[field.key]} readOnly />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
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
      )}

    </div>
  );
}

export default Docket;
