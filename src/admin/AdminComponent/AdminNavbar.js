import React from "react";
import { FiMenu, FiSearch, FiBell, FiUser, FiChevronDown } from "react-icons/fi";

function AdminNavbar({ toggleSidebar }) {
  return (
    <div style={navStyles.navbar}>
      {/* Left: Menu Toggle + Page Title */}
      <div style={navStyles.leftSection}>
        <button 
          onClick={toggleSidebar} 
          style={navStyles.menuButton}
          aria-label="Toggle Sidebar"
        >
          <FiMenu size={22} />
        </button>
        <h3 style={navStyles.title}>Dashboard Overview</h3>
      </div>

      {/* Right: Search, Notifications, Profile */}
      <div style={navStyles.rightSection}>
        
        {/* Search Bar */}
        <div style={navStyles.searchWrapper}>
          <FiSearch style={navStyles.searchIcon} />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            style={navStyles.searchInput} 
          />
        </div>

        {/* Notification Bell */}
        <button style={navStyles.iconButton}>
          <FiBell size={20} />
          <span style={navStyles.notificationBadge}>3</span>
        </button>

        {/* User Profile */}
        <div style={navStyles.profileContainer}>
          <div style={navStyles.avatar}>
            <FiUser size={18} color="white" />
          </div>
          <div style={navStyles.userInfo}>
            <span style={navStyles.userName}>Admin User</span>
            <FiChevronDown size={14} color="#64748b" />
          </div>
        </div>

      </div>
    </div>
  );
}

const navStyles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  leftSection: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  menuButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    backgroundColor: "white",
    cursor: "pointer",
    color: "#64748b",
    // We can handle the "md:hidden" logic with a simple window width check if needed,
    // but for now, it's a standard button.
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
  },
  rightSection: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  searchWrapper: {
    position: "relative",
    display: "none", // Default hidden like your Tailwind 'hidden md:block'
    alignItems: "center",
    // To show on desktop, you'd usually use a media query in a CSS file, 
    // but we can set display: 'flex' if you only target desktop.
  },
  // If you want it visible on desktop, change display above to 'flex'
  searchIcon: {
    position: "absolute",
    left: "12px",
    color: "#94a3b8",
  },
  searchInput: {
    padding: "10px 16px 10px 40px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    backgroundColor: "#f8fafc",
    width: "240px",
    outline: "none",
    fontSize: "14px",
    transition: "all 0.2s ease",
  },
  iconButton: {
    position: "relative",
    background: "none",
    border: "none",
    color: "#64748b",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "8px",
    borderRadius: "50%",
    transition: "background 0.2s",
  },
  notificationBadge: {
    position: "absolute",
    top: "4px",
    right: "4px",
    backgroundColor: "#ef4444",
    color: "white",
    fontSize: "10px",
    fontWeight: "bold",
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "2px solid white",
  },
  profileContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "4px 8px",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "background 0.2s",
  },
  avatar: {
    width: "36px",
    height: "36px",
    backgroundColor: "#3b82f6",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 6px -1px rgba(59, 130, 246, 0.2)",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  userName: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#334155",
  },
};

// Simple media query trick: enable search bar if screen is wide
if (window.innerWidth > 768) {
  navStyles.searchWrapper.display = "flex";
  navStyles.menuButton.display = "none";
}

export default AdminNavbar;