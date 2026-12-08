import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Deliveries from "../pages/Deliveries";
import Routes from "../pages/Routes";
import Vehicles from "../pages/Vehicles";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Docket from "../pages/Docket";
import DocketTrack from "../pages/DocketTrack";
import LoadingSheet from "../pages/LoadingSheet";
import "./Dashboard.css";

const pages = {
  Deliveries,
  Routes,
  Vehicles,
  Reports,
  Settings,
};

const navPages = {
  Docket,
  DocketTrack,
  "Loading Sheet": LoadingSheet,
};

function Dashboard({ userName, onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeNav, setActiveNav] = useState(null);

  const ActivePage = pages[activePage];
  const ActiveNavPage = navPages[activeNav];

  const handleSidebarSelect = (page) => {
    setActivePage(page);
    setActiveNav(null);
  };

  return (
    <div className="dashboard">
      <Sidebar activeItem={activePage} onSelect={handleSidebarSelect} />

      <div className="main-content">
        <Navbar
          userName={userName}
          onLogout={onLogout}
          activeItem={activeNav}
          onSelect={setActiveNav}
        />

        <div className="dashboard-content">
          {ActiveNavPage ? (
            <ActiveNavPage />
          ) : activePage === "Dashboard" ? (
            <>
              <h1>Dashboard</h1>
              <p>Welcome to RouteFlow Management System</p>

              <div className="stats-container">

                <div className="stat-card">
                  <h3>Total Deliveries</h3>
                  <h2>120</h2>
                  <p>All deliveries</p>
                </div>

                <div className="stat-card">
                  <h3>Pending</h3>
                  <h2>25</h2>
                  <p>Waiting for delivery</p>
                </div>

                <div className="stat-card">
                  <h3>Delivered</h3>
                  <h2>80</h2>
                  <p>Successfully delivered</p>
                </div>

                <div className="stat-card">
                  <h3>In Transit</h3>
                  <h2>15</h2>
                  <p>On the way</p>
                </div>

              </div>
            </>
          ) : (
            <ActivePage />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
