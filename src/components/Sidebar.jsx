import logo from "../assets/Logo2.png";
import "./Sidebar.css";

const menuItems = [
  "Dashboard",
  "Deliveries",
  "Routes",
  "Vehicles",
  "Reports",
  "Settings",
];

function Sidebar({ activeItem, onSelect }) {
  return (
    <aside className="sidebar">

      <img className="logo" src={logo} alt="RouteFlow" />

      <ul className="menu">
        {menuItems.map((item) => (
          <li
            key={item}
            className={item === activeItem ? "active" : ""}
            onClick={() => onSelect(item)}
          >
            {item}
          </li>
        ))}
      </ul>

    </aside>
  );
}

export default Sidebar;
