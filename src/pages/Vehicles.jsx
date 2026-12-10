import truckImg from "../assets/delivery_truck.png";
import warehouseImg from "../assets/warehouse.png";
import "./Vehicles.css";

function Vehicles({
  routes = [],
  loadingSheets = [],
  inTransit = [],
  delivered = [],
}) {
  const vehicles = [...new Map(routes.map((r) => [r.vehicleNumber, r])).values()];

  const getVehicleStatus = (vehicleNumber) => {
    if (inTransit.some((v) => v.vehicleNumber === vehicleNumber))
      return { label: "In Transit", className: "transit" };
    if (delivered.some((v) => v.vehicleNumber === vehicleNumber))
      return { label: "Delivered", className: "delivered" };
    const sheet = loadingSheets.find((s) => s.vehicleNumber === vehicleNumber);
    if (sheet) return { label: "Assigned", className: "assigned" };
    return { label: "Available", className: "available" };
  };

  return (
    <div className="vehicles-page">

      <div className="vehicles-header">
        <div className="vehicles-header-text">
          <h1>Vehicles</h1>
          <p>Manage your delivery fleet and track vehicle status.</p>
        </div>
        <img src={warehouseImg} alt="Warehouse" className="warehouse-img" />
      </div>

      {vehicles.length === 0 ? (
        <div className="vehicles-empty">
          <img src={truckImg} alt="No vehicles" />
          <p>No vehicles found. Add vehicles from the Routes page.</p>
        </div>
      ) : (
        <div className="vehicles-grid">
          {vehicles.map((vehicle) => {
            const status = getVehicleStatus(vehicle.vehicleNumber);
            return (
              <div className="vehicle-card" key={vehicle.vehicleNumber}>
                <div className="vehicle-card-top">
                  <img src={truckImg} alt="Vehicle" className="vehicle-img" />
                  <span className={`vehicle-status ${status.className}`}>
                    {status.label}
                  </span>
                </div>

                <h3 className="vehicle-number">{vehicle.vehicleNumber}</h3>

                <div className="vehicle-details">
                  <div className="vehicle-detail">
                    <span className="detail-label">Driver</span>
                    <span className="detail-value">{vehicle.driverName}</span>
                  </div>
                  <div className="vehicle-detail">
                    <span className="detail-label">Contact</span>
                    <span className="detail-value">{vehicle.driverContact}</span>
                  </div>
                  <div className="vehicle-detail">
                    <span className="detail-label">Route</span>
                    <span className="detail-value">
                      {vehicle.from} → {vehicle.to}
                    </span>
                  </div>
                  <div className="vehicle-detail">
                    <span className="detail-label">Size</span>
                    <span className="detail-value">{vehicle.vehicleSize} ft</span>
                  </div>
                  <div className="vehicle-detail">
                    <span className="detail-label">Capacity</span>
                    <span className="detail-value">{vehicle.vehicleCapacity} kg</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default Vehicles;
