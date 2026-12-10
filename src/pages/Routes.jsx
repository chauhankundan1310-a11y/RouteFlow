import { useState } from "react";
import RouteEntry from "./RouteEntry";
import "./Routes.css";

function Routes({ routes, setRoutes }) {
  const [showEntry, setShowEntry] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleCreate = (newRoute) => {
    setRoutes((prev) => [...prev, newRoute]);
    setShowEntry(false);
  };

  const handleUpdate = (updatedRoute) => {
    setRoutes((prev) =>
      prev.map((route, index) =>
        index === editingIndex ? updatedRoute : route
      )
    );
    setEditingIndex(null);
  };

  if (showEntry) {
    return (
      <RouteEntry
        onCancel={() => setShowEntry(false)}
        onSubmit={handleCreate}
      />
    );
  }

  if (editingIndex !== null) {
    return (
      <RouteEntry
        route={routes[editingIndex]}
        onCancel={() => setEditingIndex(null)}
        onSubmit={handleUpdate}
      />
    );
  }

  return (
    <div className="routes-page">

      <div className="routes-navbar">
        <button className="create-route-btn" onClick={() => setShowEntry(true)}>
          Create Route
        </button>
      </div>

      <table className="routes-table">
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
            <th>Vehicle Number</th>
            <th>Driver Name</th>
            <th>Driver Contact</th>
            <th>Size (ft)</th>
            <th>Capacity (kg)</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {routes.length === 0 ? (
            <tr>
              <td colSpan="8" className="empty-row">
                No routes found. Click Create Route to add one.
              </td>
            </tr>
          ) : (
            routes.map((route, index) => (
              <tr key={index}>
                <td>{route.from}</td>
                <td>{route.to}</td>
                <td>{route.vehicleNumber}</td>
                <td>{route.driverName}</td>
                <td>{route.driverContact}</td>
                <td>{route.vehicleSize}</td>
                <td>{route.vehicleCapacity}</td>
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

export default Routes;
