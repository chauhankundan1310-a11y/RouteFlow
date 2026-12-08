import profileImg from "../assets/profile-img.png";
import "./Navbar.css";

const navItems = ["Docket", "DocketTrack", "Loading Sheet"];

function Navbar({ userName, onLogout, activeItem, onSelect }) {
  return (
    <nav className="navbar">

      <ul className="nav-menu">
        {navItems.map((item) => (
          <li
            key={item}
            className={item === activeItem ? "active" : ""}
            onClick={() => onSelect(item)}
          >
            {item}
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
