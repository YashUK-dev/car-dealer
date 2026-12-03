import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { getCarStats } from "../services/carService";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { admin } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    reserved: 0,
    sold: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getCarStats()
      .then((response) => {
        if (active && response?.data) {
          setStats(response.data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err?.response?.data?.message ||
              "Unable to load inventory summary.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const statCards = [
    {
      label: "Total Inventory",
      value: stats.total,
      note: "All vehicles in catalog",
      modifier: "total",
    },
    {
      label: "Available",
      value: stats.available,
      note: "Ready for sale",
      modifier: "available",
    },
    {
      label: "Reserved",
      value: stats.reserved,
      note: "On hold for buyers",
      modifier: "reserved",
    },
    {
      label: "Sold",
      value: stats.sold,
      note: "Completed deliveries",
      modifier: "sold",
    },
  ];

  return (
    <section className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div>
          <span className="admin-section-eyebrow">DASHBOARD</span>
          <h1>Inventory Summary</h1>
          <p>
            Welcome back{admin?.email ? `, ${admin.email}` : ""}. Overview of
            your current dealership stock.
          </p>
        </div>

        <Link to="/admin/cars" className="admin-primary-link">
          View Inventory Table ↗
        </Link>
      </div>

      {loading ? (
        <div className="admin-panel-message">
          <p>Loading inventory statistics...</p>
        </div>
      ) : error ? (
        <div className="admin-panel-error" role="alert">
          {error}
        </div>
      ) : (
        <div className="admin-stats-grid">
          {statCards.map((card) => (
            <article
              key={card.label}
              className={`admin-stat-card stat-${card.modifier}`}
            >
              <span className="admin-stat-label">{card.label}</span>
              <strong className="admin-stat-value">{card.value}</strong>
              <span className="admin-stat-note">{card.note}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminDashboard;
