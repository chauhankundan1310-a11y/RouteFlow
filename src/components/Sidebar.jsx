import logo from "../assets/Logo.png";
import iconDashboard from "../assets/Dashboard.svg";
import iconDeliveries from "../assets/icon_deliveries.png";
import iconRoutes from "../assets/icon_routes.png";
import iconVehicles from "../assets/icon_vehicles.png";
import iconReports from "../assets/icon_reports.png";
import "./Sidebar.css";

const menuItems = [
  { label: "Dashboard", icon: iconDashboard },
  { label: "Deliveries", icon: iconDeliveries },
  { label: "Routes", icon: iconRoutes },
  { label: "Vehicles", icon: iconVehicles },
  { label: "Reports", icon: iconReports },
];

function Sidebar({ activeItem, onSelect }) {
  return (
    <aside className="sidebar">

      <img className="logo" src={logo} alt="RouteFlow" />

      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item.label}
            className={item.label === activeItem ? "active" : ""}
            onClick={() => onSelect(item.label)}
          >
            {item.icon && <img src={item.icon} alt="" className="menu-icon" />}
            {item.label}
          </li>
        ))}
      </ul>

    </aside>
  );
}

export default Sidebar;
