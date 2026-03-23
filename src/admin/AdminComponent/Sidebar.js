import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiHome, FiPlusSquare, FiPackage, FiBarChart2, FiUser } from "react-icons/fi";

function Sidebar() {
  const location = useLocation();

  // Helper function for Nav Link styles
  const getLinkStyle = (path) => {
    const isActive = location.pathname === path;
    return {
      ...styles.link,
      backgroundColor: isActive ? "#1e293b" : "transparent",
      color: isActive ? "#3b82f6" : "#94a3b8",
      fontWeight: isActive ? "700" : "500",
    };
  };

  return (
    <div style={styles.sidebar}>
      {/* Logo Header */}
      <div style={styles.header}>
        <div style={styles.logoBox}>
          <FiPackage size={24} color="white" />
        </div>
        <div>
          <h2 style={styles.logoText}>K-Tech Admin</h2>
          <p style={styles.logoSubtext}>Management Panel</p>
        </div>
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        <Link to="/admin/dashboard" style={getLinkStyle("/admin/dashboard")}>
          <FiHome size={20} /> Dashboard
        </Link>

        <Link to="/admin/add-product" style={getLinkStyle("/admin/add-product")}>
          <FiPlusSquare size={20} /> Add Product
        </Link>

        <Link to="/admin/products" style={getLinkStyle("/admin/products")}>
          <FiPackage size={20} /> Products
        </Link>

        <Link to="/admin/analytics" style={getLinkStyle("/admin/analytics")}>
          <FiBarChart2 size={20} /> Analytics
        </Link>

        <Link to="/admin/users" style={getLinkStyle("/admin/users")}>
          <FiUser size={20} /> Users
        </Link>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    height: "100vh",
    width: "260px",
    backgroundColor: "#0f172a", // Dark navy
    color: "white",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    boxShadow: "4px 0 10px rgba(0,0,0,0.1)",
    position: "fixed", // Keeps sidebar in place while scrolling content
    left: 0,
    top: 0,
    zIndex: 999,
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "32px",
    paddingBottom: "24px",
    borderBottom: "1px solid #1e293b",
  },
  logoBox: {
    width: "42px",
    height: "42px",
    background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
  },
  logoText: {
    fontSize: "18px",
    fontWeight: "800",
    margin: 0,
    letterSpacing: "-0.5px",
    color: "#f8fafc",
  },
  logoSubtext: {
    fontSize: "11px",
    color: "#64748b",
    margin: 0,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  nav: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 16px",
    borderRadius: "12px",
    textDecoration: "none",
    fontSize: "14px",
    transition: "all 0.2s ease-in-out",
  },
};

export default Sidebar;