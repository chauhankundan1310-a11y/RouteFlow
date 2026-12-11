import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
} from "recharts";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Deliveries from "../pages/Deliveries";
import Routes from "../pages/Routes";
import Vehicles from "../pages/Vehicles";
import Reports from "../pages/Reports";
import Docket from "../pages/Docket";
import DocketTrack from "../pages/DocketTrack";
import LoadingSheet from "../pages/LoadingSheet";
import RaiseTicket from "../pages/RaiseTicket";
import iconDeliveries from "../assets/icon_deliveries.png";
import iconDockets from "../assets/icon_dockets.png";
import iconPending from "../assets/icon_pending.png";
import iconDelivered from "../assets/icon_delivered.png";
import iconVehicles from "../assets/icon_vehicles.png";
import courierImg from "../assets/delivery_courier.png";
import "./Dashboard.css";

const pages = {
  Deliveries,
  Routes,
  Vehicles,
  Reports,
};

const navPages = {
  Docket,
  DocketTrack,
  "Loading Sheet": LoadingSheet,
  RaiseTicket,
};

const loadFromStorage = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

const parseDate = (dateStr) => {
  if (!dateStr) return null;
  const [day, month, year] = dateStr.split("/").map(Number);
  if (!day || !month || !year) return null;
  return new Date(year, month - 1, day);
};

const DONUT_COLORS = ["#16a34a", "#f59e0b", "#2563eb"];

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

  const completionPercent =
    dockets.length > 0
      ? Math.round((deliveredDocketCount / dockets.length) * 100)
      : 0;

  const donutData = [
    { name: "Delivered", value: deliveredDocketCount },
    { name: "Pending", value: pendingDocketCount },
    { name: "In Transit", value: transitDocketCount },
  ].filter((item) => item.value > 0);

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date;
  });

  const dailyData = last7Days.map((date) => {
    const label = date.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    });
    const count = delivered.filter((vehicle) => {
      const deliveredDate = parseDate(vehicle.deliveredDate);
      return (
        deliveredDate &&
        deliveredDate.toDateString() === date.toDateString()
      );
    }).length;
    return { day: label, deliveries: count };
  });

  const lineData = dailyData.map((item, i) => ({
    ...item,
    cumulative: dailyData
      .slice(0, i + 1)
      .reduce((sum, d) => sum + d.deliveries, 0),
  }));

  const activityItems = [
    ...delivered.map((vehicle) => ({
      id: vehicle.sheetNo,
      status: "Delivered",
      date: vehicle.deliveredDate,
      vehicleNumber: vehicle.vehicleNumber,
      route: vehicle.route,
    })),
    ...inTransit.map((vehicle) => {
      const sheet = loadingSheets.find((s) => s.sheetNo === vehicle.sheetNo);
      return {
        id: vehicle.sheetNo,
        status: "In Transit",
        date: sheet?.date || "-",
        vehicleNumber: vehicle.vehicleNumber,
        route: vehicle.route,
      };
    }),
  ]
    .sort((a, b) => {
      const dateA = parseDate(a.date)?.getTime() || 0;
      const dateB = parseDate(b.date)?.getTime() || 0;
      return dateB - dateA;
    })
    .slice(0, 6);

  const statCards = [
    {
      title: "Total Deliveries",
      value: loadingSheets.length,
      subtitle: "Loading sheets created",
      icon: iconDeliveries,
      color: "#2563eb",
      bg: "#eff6ff",
    },
    {
      title: "Total Dockets",
      value: dockets.length,
      subtitle: "All dockets",
      icon: iconDockets,
      color: "#7c3aed",
      bg: "#f5f3ff",
    },
    {
      title: "Pending",
      value: pendingDocketCount,
      subtitle: "Dockets not dispatched",
      icon: iconPending,
      color: "#d97706",
      bg: "#fffbeb",
    },
    {
      title: "Delivered",
      value: deliveredDocketCount,
      subtitle: "Dockets delivered",
      icon: iconDelivered,
      color: "#16a34a",
      bg: "#f0fdf4",
    },
    {
      title: "In Transit",
      value: transitDocketCount,
      subtitle: "Dockets on the way",
      icon: iconVehicles,
      color: "#0891b2",
      bg: "#ecfeff",
    },
  ];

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
              delivered={delivered}
              setDelivered={setDelivered}
            />
          ) : activePage === "Dashboard" ? (
            <div className="dashboard-home">

              {/* Stats Cards */}
              <div className="stats-grid">
                {statCards.map((card) => (
                  <div className="stat-card-v2" key={card.title}>
                    <div
                      className="stat-icon"
                      style={{ background: card.bg }}
                    >
                      <img src={card.icon} alt={card.title} />
                    </div>
                    <div className="stat-info">
                      <h3>{card.title}</h3>
                      <h2 style={{ color: card.color }}>{card.value}</h2>
                      <p>{card.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Row 1: Donut + Progress */}
              <div className="charts-row">
                <div className="chart-card">
                  <h3 className="chart-title">Docket Status</h3>
                  {donutData.length === 0 ? (
                    <p className="chart-empty">No docket data yet</p>
                  ) : (
                    <>
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <Pie
                            data={donutData}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={60}
                            outerRadius={85}
                            paddingAngle={3}
                          >
                            {donutData.map((entry, index) => (
                              <Cell
                                key={entry.name}
                                fill={DONUT_COLORS[index % DONUT_COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </>
                  )}
                </div>

                <div className="chart-card progress-card">
                  <h3 className="chart-title">Delivery Completion</h3>
                  <div className="progress-ring">
                    <svg viewBox="0 0 120 120" className="progress-svg">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="12"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#16a34a"
                        strokeWidth="12"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 52}
                        strokeDashoffset={
                          2 * Math.PI * 52 * (1 - completionPercent / 100)
                        }
                        transform="rotate(-90 60 60)"
                        className="progress-circle"
                      />
                    </svg>
                    <div className="progress-label">
                      <span className="progress-percent">{completionPercent}%</span>
                      <span className="progress-text">Completed</span>
                    </div>
                  </div>
                  <p className="progress-sub">
                    {deliveredDocketCount} of {dockets.length} dockets delivered
                  </p>
                </div>
              </div>

              {/* Charts Row 2: Bar + Line */}
              <div className="charts-row">
                <div className="chart-card">
                  <h3 className="chart-title">Daily Deliveries (Last 7 Days)</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={dailyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar dataKey="deliveries" fill="#2563eb" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card">
                  <h3 className="chart-title">Delivery Performance Trend</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <LineChart data={lineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="deliveries"
                        stroke="#2563eb"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        name="Daily"
                      />
                      <Line
                        type="monotone"
                        dataKey="cumulative"
                        stroke="#16a34a"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                        name="Cumulative"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="activity-section">
                <h3 className="chart-title">Recent Activity</h3>
                <div className="activity-layout">
                  <div className="activity-list">
                    {activityItems.length === 0 ? (
                      <p className="chart-empty">
                        No recent activity. Dispatch a loading sheet to get started.
                      </p>
                    ) : (
                      activityItems.map((item) => (
                        <div className="activity-item" key={item.id + item.status}>
                          <div
                            className={`activity-dot ${
                              item.status === "Delivered" ? "green" : "blue"
                            }`}
                          />
                          <div className="activity-info">
                            <h4>{item.id}</h4>
                            <p>{item.vehicleNumber} • {item.route}</p>
                          </div>
                          <div className="activity-meta">
                            <span
                              className={`status-pill ${
                                item.status === "Delivered" ? "green" : "blue"
                              }`}
                            >
                              {item.status}
                            </span>
                            <span className="activity-date">{item.date}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <img src={courierImg} alt="Delivery activity" className="activity-img" />
                </div>
              </div>

            </div>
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
