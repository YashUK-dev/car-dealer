import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import "./AdminLayout.css";

function AdminLayout() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      navigate("/admin/login", { replace: true });
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Link to="/admin" className="admin-brand-link">
            <span className="admin-brand-icon">A</span>
            <div>
              <span className="admin-brand-name">YOUR DEALERSHIP</span>
              <span className="admin-brand-sub">ADMIN CONSOLE</span>
            </div>
          </Link>
        </div>

        <nav className="admin-nav" aria-label="Admin navigation">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/cars"
            className={({ isActive }) =>
              `admin-nav-link ${isActive ? "active" : ""}`
            }
          >
            Inventory
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/cars" className="admin-public-link">
            View Public Inventory ↗
          </Link>
        </div>
      </aside>

      <div className="admin-main-area">
        <header className="admin-header">
          <div className="admin-header-title">
            <span>MANAGEMENT</span>
            <p>Dealership Overview</p>
          </div>

          <div className="admin-header-actions">
            {admin?.email && (
              <span className="admin-user-email" title={admin.email}>
                {admin.email}
              </span>
            )}

            <button
              type="button"
              className="admin-logout-button"
              onClick={handleLogout}
              disabled={loggingOut}
            >
              {loggingOut ? "Logging out..." : "Logout"}
            </button>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
