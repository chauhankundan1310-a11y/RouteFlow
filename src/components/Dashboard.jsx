import { useEffect, useState } from "react";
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

const loadFromStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

function Dashboard({ userName, onLogout }) {
  const [activePage, setActivePage] = useState("Dashboard");
  const [activeNav, setActiveNav] = useState(null);
  const [dockets, setDockets] = useState(() => loadFromStorage("rf_dockets"));
  const [routes, setRoutes] = useState(() => loadFromStorage("rf_routes"));
  const [loadingSheets, setLoadingSheets] = useState(() =>
    loadFromStorage("rf_loading_sheets")
  );
  const [inTransit, setInTransit] = useState(() =>
    loadFromStorage("rf_in_transit")
  );
  const [delivered, setDelivered] = useState(() =>
    loadFromStorage("rf_delivered")
  );

  useEffect(() => {
    localStorage.setItem("rf_dockets", JSON.stringify(dockets));
  }, [dockets]);

  useEffect(() => {
    localStorage.setItem("rf_routes", JSON.stringify(routes));
  }, [routes]);

  useEffect(() => {
    localStorage.setItem("rf_loading_sheets", JSON.stringify(loadingSheets));
  }, [loadingSheets]);

  useEffect(() => {
    localStorage.setItem("rf_in_transit", JSON.stringify(inTransit));
  }, [inTransit]);

  useEffect(() => {
    localStorage.setItem("rf_delivered", JSON.stringify(delivered));
  }, [delivered]);

  const ActivePage = pages[activePage];
  const ActiveNavPage = navPages[activeNav];

  const handleSidebarSelect = (page) => {
    setActivePage(page);
    setActiveNav(null);
  };

  const countSheetDockets = (sheetNo) =>
    loadingSheets.find((sheet) => sheet.sheetNo === sheetNo)
      ?.docketDetails.length || 0;

  const deliveredDocketCount = delivered.reduce(
    (sum, vehicle) => sum + countSheetDockets(vehicle.sheetNo),
    0
  );
  const transitDocketCount = inTransit.reduce(
    (sum, vehicle) => sum + countSheetDockets(vehicle.sheetNo),
    0
  );
  const pendingDocketCount =
    dockets.length - transitDocketCount - deliveredDocketCount;

  return (
    <div className="dashboard">
      <Sidebar
        activeItem={activeNav ? null : activePage}
        onSelect={handleSidebarSelect}
      />

      <div className="main-content">
        <Navbar
          userName={userName}
          onLogout={onLogout}
          activeItem={activeNav}
          onSelect={setActiveNav}
        />

        <div className="dashboard-content">
          {ActiveNavPage ? (
            <ActiveNavPage
              dockets={dockets}
              setDockets={setDockets}
              routes={routes}
              setRoutes={setRoutes}
              loadingSheets={loadingSheets}
              setLoadingSheets={setLoadingSheets}
              inTransit={inTransit}
              setInTransit={setInTransit}
            />
          ) : activePage === "Dashboard" ? (
            <>
              <h1>Dashboard</h1>
              <p>Welcome to RouteFlow Management System</p>

              <div className="stats-container">

                <div className="stat-card">
                  <h3>Total Deliveries</h3>
                  <h2>{loadingSheets.length}</h2>
                  <p>Loading sheets created</p>
                </div>

                <div className="stat-card">
                  <h3>Total Dockets</h3>
                  <h2>{dockets.length}</h2>
                  <p>All dockets</p>
                </div>

                <div className="stat-card">
                  <h3>Pending</h3>
                  <h2>{pendingDocketCount}</h2>
                  <p>Dockets not dispatched</p>
                </div>

                <div className="stat-card">
                  <h3>Delivered</h3>
                  <h2>{deliveredDocketCount}</h2>
                  <p>Dockets delivered</p>
                </div>

                <div className="stat-card">
                  <h3>In Transit</h3>
                  <h2>{transitDocketCount}</h2>
                  <p>Dockets on the way</p>
                </div>

              </div>
            </>
          ) : (
            <ActivePage
              dockets={dockets}
              setDockets={setDockets}
              routes={routes}
              setRoutes={setRoutes}
              loadingSheets={loadingSheets}
              inTransit={inTransit}
              setInTransit={setInTransit}
              delivered={delivered}
              setDelivered={setDelivered}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
