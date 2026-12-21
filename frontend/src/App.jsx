
import { useEffect, useState } from "react";
import "./App.css";


const API_URL = import.meta.env.VITE_API_URL || "https://security-audit-and-access-monitoring.onrender.com";
function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [token, setToken] = useState("");
  const [admin, setAdmin] = useState(null);
  const [activePage, setActivePage] = useState("Overview");
  const [stats, setStats] = useState(null);
  const [auditLogs, setAuditLogs] = useState([]);
  const [securityAlerts, setSecurityAlerts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Admin login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (data.user.role !== "admin") {
        throw new Error("Access denied. Admin account required.");
      }

      setToken(data.token);
      setAdmin(data.user);
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  // User Registration
const handleRegister = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Registration failed");
    }

    alert("Registration successful! Please log in.");
    setIsRegistering(false);
    setName("");
    setPassword("");
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

  // Fetch real dashboard statistics
  useEffect(() => {
    if (!token) return;

    const fetchStats = async () => {
      try {
        const response = await fetch(`${API_URL}/admin/stats`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load statistics");
        }

        setStats(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchStats();
  }, [token]);
    // Fetch audit logs and security alerts
  useEffect(() => {
    if (!token) return;

    const fetchPageData = async () => {
      try {
        if (activePage === "Audit Logs") {
          const response = await fetch(`${API_URL}/admin/audit-logs`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || "Unable to load audit logs");
          }

          setAuditLogs(data);
        }

        if (activePage === "Security Alerts") {
          const response = await fetch(`${API_URL}/admin/security-alerts`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || "Unable to load security alerts");
          }

          setSecurityAlerts(data);
        }
      } catch (err) {
        setError(err.message);
      }
    };

    fetchPageData();
  }, [token, activePage]);
  
  // Login screen
  const handleLogout = async () => {
  try {
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (!response.ok) {
      console.error("Unable to save logout audit log");
    }
  } catch (err) {
    console.error("Logout error:", err.message);
  } finally {
    setToken("");
    setAdmin(null);
    setStats(null);
    setEmail("");
    setPassword("");
    setActivePage("Overview");
    setError("");
  }
};
  // Login and Registration screen
  if (!admin) {
    return (
      <div className="login-page">
        <form
          className="login-card"
          onSubmit={isRegistering ? handleRegister : handleLogin}
        >
          <div className="login-logo">SW</div>

          <h1>SecureWatch</h1>

          <p className="login-description">
            Security Audit & Access Monitoring
          </p>

          <h2>{isRegistering ? "Create Account" : "Admin Login"}</h2>

          {isRegistering && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </>
          )}

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={8}
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : isRegistering
                ? "Create Account"
                : "Sign In"}
          </button>

          <p className="login-footer">
            {isRegistering
              ? "Already have an account?"
              : "New user?"}

            <button
              type="button"
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError("");
                setName("");
                setPassword("");
              }}
              style={{
                background: "none",
                color: "#2563eb",
                border: "none",
                cursor: "pointer",
                marginLeft: "5px",
                width: "auto",
                padding: "4px"
              }}
            >
              {isRegistering ? "Login" : "Register"}
            </button>
          </p>
        </form>
      </div>
    );
  }


  const dashboardStats = [
    {
      title: "Total Users",
      value: stats?.totalUsers ?? "—",
      icon: "👥"
    },
    {
      title: "Successful Logins",
      value: stats?.successfulLogins ?? "—",
      icon: "✓"
    },
    {
      title: "Failed Logins",
      value: stats?.failedLogins ?? "—",
      icon: "⚠"
    },
    {
      title: "Open Alerts",
      value: stats?.openAlerts ?? "—",
      icon: "🚨"
    }
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>SecureWatch</h2>
        <p className="sidebar-subtitle">ACCESS MONITORING</p>

        <nav>
          {["Overview", "Audit Logs", "Security Alerts"].map((page) => (
            <button
              key={page}
              className={
                activePage === page ? "nav-item active" : "nav-item"
              }
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          ))}
        </nav> 
    
      
        

        <div className="sidebar-bottom">
          <p>Security Monitoring System</p>
          <span>Admin Panel</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Security Audit & Access Monitoring Dashboard</p>
          </div>

          <div className="admin-profile">
            <span className="admin-avatar">
              {admin.name.charAt(0).toUpperCase()}
            </span>
            <span>{admin.name}</span>
            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>

        {activePage === "Overview" && (
          <>
            <section className="welcome">
              <div>
                <h2>Welcome, {admin.name}</h2>
                <p>
                  Monitor user activities and identify suspicious access.
                </p>
              </div>

              <span className="system-status">● Connected</span>
            </section>

            {error && <p className="error-message">{error}</p>}

            <section className="stats-grid">
              {dashboardStats.map((item) => (
                <div className="stat-card" key={item.title}>
                  <div className="stat-top">
                    <span>{item.title}</span>
                    <span className="stat-icon">{item.icon}</span>
                  </div>
                  <h2>{item.value}</h2>
                </div>
              ))}
            </section>

            <section className="content-card">
              <h2>Security Overview</h2>
              <p>
                Dashboard statistics are retrieved from your backend API
                and MongoDB database.
              </p>
            </section>
          </>
        )}
        {activePage === "Audit Logs" && (
  <section className="content-card">
    <h2>Audit Logs</h2>

    {auditLogs.length === 0 ? (
      <p>No audit records found.</p>
    ) : (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Email</th>
              <th>Action</th>
              <th>Status</th>
              <th>IP Address</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {auditLogs.map((log) => (
              <tr key={log._id}>
                <td>{log.email}</td>
                <td>{log.action}</td>
                <td>{log.status}</td>
                <td>{log.ipAddress}</td>
                <td>{new Date(log.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
)}
       
{activePage === "Security Alerts" && (
  <section className="content-card">
    <h2>Security Alerts</h2>

    {securityAlerts.length === 0 ? (
      <p>No security alerts found.</p>
    ) : (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Email</th>
              <th>Alert</th>
              <th>Attempts</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {securityAlerts.map((alert) => (
              <tr key={alert._id}>
                <td>{alert.email}</td>
                <td>{alert.message}</td>
                <td>{alert.failedAttempts}</td>
                <td>{alert.severity}</td>
                <td>{alert.status}</td>
                <td>{new Date(alert.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
)}
        
      </main>
    </div>
  );
}

export default App;
