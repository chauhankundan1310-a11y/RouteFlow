import { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => localStorage.getItem("rf_logged_in") === "true"
  );
  const [userName, setUserName] = useState(
    () => localStorage.getItem("rf_user_name") || ""
  );

  const handleLogin = (name) => {
    setUserName(name);
    setIsLoggedIn(true);
    localStorage.setItem("rf_logged_in", "true");
    localStorage.setItem("rf_user_name", name);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    localStorage.removeItem("rf_logged_in");
    localStorage.removeItem("rf_user_name");
  };

  return isLoggedIn ? (
    <Dashboard userName={userName} onLogout={handleLogout} />
  ) : (
    <Login onLogin={handleLogin} />
  );
}

export default App;
