import profileImg from "../assets/profile-img.png";
import docketIcon from "../assets/docket.png";
import docketTrackIcon from "../assets/DocketTrack.png";
import loadingSheetIcon from "../assets/Loadingsheet.png";
import riseTicketIcon from "../assets/RiseTicket.png";
import "./Navbar.css";

const navItems = [
  { label: "Docket", icon: docketIcon },
  { label: "DocketTrack", icon: docketTrackIcon },
  { label: "Loading Sheet", icon: loadingSheetIcon },
  { label: "RaiseTicket", icon: riseTicketIcon },
];

function Navbar({ userName, onLogout, activeItem, onSelect }) {
  return (
    <nav className="navbar">

      <ul className="nav-menu">
        {navItems.map(({ label, icon }) => (
          <li
            key={label}
            className={label === activeItem ? "active" : ""}
            onClick={() => onSelect(label)}
          >
            {icon && <img className="nav-icon" src={icon} alt="" />}
            {label}
          </li>
        ))}
      </ul>

      <div className="navbar-right">

        <button className="notification">
          🔔
        </button>

        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>

        <div className="profile">
          <img className="profile-icon" src={profileImg} alt="Profile" />

          <div>
            <h4>Hello, {userName}</h4>
          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
