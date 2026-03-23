import Sidebar from "./AdminComponent/Sidebar";
import AdminNavbar from "./AdminComponent/AdminNavbar";
import { useState, useEffect } from "react";

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Update mobile state on resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div style={styles.layoutContainer}>
      {/* --- Sidebar Wrapper --- */}
      <aside style={{
        ...styles.sidebarWrapper,
        transform: isMobile 
          ? (sidebarOpen ? "translateX(0)" : "translateX(-100%)") 
          : "translateX(0)",
        position: "fixed",
      }}>
        <Sidebar />
      </aside>

      {/* --- Main Content Area --- */}
      <div style={{
        ...styles.mainArea,
        marginLeft: isMobile ? "0" : "260px" // Push content only on desktop
      }}>
        <header style={styles.navbarHeader}>
          <AdminNavbar toggleSidebar={toggleSidebar} />
        </header>

        <main style={styles.mainContent}>
          {children}
        </main>
      </div>

      {/* --- Mobile Overlay --- */}
      {isMobile && sidebarOpen && (
        <div style={styles.overlay} onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  );
}

const styles = {
  layoutContainer: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#f8fafc", // Light dashboard background
    color: "#1e293b",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  sidebarWrapper: {
    width: "260px",
    height: "100vh",
    top: 0,
    left: 0,
    zIndex: 1000,
    transition: "transform 0.3s ease-in-out",
    backgroundColor: "#0f172a",
  },
  mainArea: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0, // Prevents flex items from overflowing
  },
        navbarHeader: {
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    padding: "16px 32px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  mainContent: {
    padding: "40px",
    flex: 1,
    overflowY: "auto",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    backdropFilter: "blur(2px)", // Modern professional touch
    zIndex: 900,
  }
};

export default AdminLayout;