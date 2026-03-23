import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiMenu, FiX, FiUser } from 'react-icons/fi';
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate("/login");
  };

  const handleDashboardNavigation = () => {
    navigate("/admin/dashboard");
    setUserDropdownOpen(false);
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;

  return (
    <nav style={styles.nav}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@700;900&display=swap');
        
        /* Active Link Styling */
        .nav-link.active {
          color: #007bff !important;
          font-weight: 800 !important;
          border-bottom: 2px solid #007bff;
        }

        .nav-link:hover {
          color: #007bff !important;
        }

        .logo-text:hover {
          color: #0056b3 !important;
          transform: scale(1.02);
        }

        .nav-icon:hover {
          color: #007bff !important;
          transform: translateY(-2px);
        }

        /* User dropdown */
        .user-dropdown {
          position: relative;
        }

        .user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #f8f9fa;
          border: 1px solid #e9ecef;
          padding: 8px 16px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          font-size: 13px;
          color: #495057;
          transition: all 0.2s;
        }

        .user-btn:hover {
          background: #e9ecef;
        }

        .dropdown-menu {
          position: absolute;
          top: 110%;
          right: 0;
          background: white;
          border: 1px solid #dee2e6;
          border-radius: 8px;
          box-shadow: 0 10px 20px rgba(0,0,0,0.15);
          min-width: 160px;
          z-index: 1001;
          display: flex;
          flex-direction: column;
        }

        .dropdown-item {
          padding: 12px 16px;
          cursor: pointer;
          font-size: 14px;
          color: #495057;
          border: none;
          background: none;
          width: 100%;
          text-align: left;
          transition: background 0.2s;
        }

        .dropdown-item:hover {
          background: #f8f9fa;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .nav-links-container {
            display: ${isMobileMenuOpen ? "flex" : "none"} !important;
            flex-direction: column;
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: white;
            padding: 20px;
            box-shadow: 0 10px 15px rgba(0,0,0,0.1);
            gap: 20px !important;
            margin-left: 0 !important;
            z-index: 999;
          }
          .mobile-toggle {
            display: block !important;
          }
          .dropdown-menu {
            right: auto;
            left: 0;
          }
        }
      `}</style>

      <div style={styles.Part}>
        <div 
          style={styles.mobileToggle} 
          className="mobile-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </div>

        <h4 className="logo-text" style={styles.logo} onClick={() => navigate("/")}>
          K<span style={styles.logoHighlight}>-</span>TECH
        </h4>

        <div style={styles.links} className="nav-links-container">
          <NavLink to="/" className="nav-link" style={styles.linkItem}>Home</NavLink>
          <NavLink to="/products" className="nav-link" style={styles.linkItem}>Shop</NavLink>
          <NavLink to="/aboutUs" className="nav-link" style={styles.linkItem}>About Us</NavLink>
          <NavLink to="/blog" className="nav-link" style={styles.linkItem}>Blog</NavLink>
          <NavLink to="/contact" className="nav-link" style={styles.linkItem}>Contact Us</NavLink>
        </div>
      </div>

      <div style={styles.Part2}>
        <div style={styles.searchContainer}>
          <input 
            type="text" 
            placeholder="Search..." 
            style={{
              ...styles.searchInput,
              width: isSearchOpen ? "150px" : "0px",
              padding: isSearchOpen ? "8px 12px" : "0px",
              opacity: isSearchOpen ? 1 : 0,
            }} 
          />
          <FiSearch 
            className="nav-icon" 
            style={styles.icon} 
            onClick={() => setIsSearchOpen(!isSearchOpen)} 
          />
        </div>

        <div style={styles.cartWrapper}>
          <FiShoppingCart className="nav-icon" style={styles.icon} />
          <span style={styles.cartBadge}>0</span>
        </div>

        {user ? (
          <div className="user-dropdown">
            <button 
              className="user-btn"
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            >
              <FiUser size={20} />
              Account
            </button>
            {userDropdownOpen && (
              <div className="dropdown-menu">
                <button className="dropdown-item" onClick={handleDashboardNavigation}>
                  Dashboard
                </button>
                <button className="dropdown-item" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <NavLink to="/login" className="nav-link" style={styles.loginBtn}>Login</NavLink>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 60px",
    background: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  Part: {
    display: "flex",
    alignItems: "center",
  },
  mobileToggle: {
    display: "none",
    marginRight: "15px",
    cursor: "pointer",
  },
  logo: {
    fontFamily: "'Exo 2', sans-serif",
    fontSize: "24px",
    fontWeight: "900",
    letterSpacing: "1px",
    color: "#1a1a1a",
    margin: 0,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  logoHighlight: {
    color: "#007bff",
    fontSize: "28px",
    margin: "0 2px",
  },
  links: {
    display: "flex",
    gap: "25px",
    alignItems: "center",
    marginLeft: "40px",
  },
  linkItem: {
    textDecoration: "none",
    color: "#444",
    fontWeight: "600",
    fontSize: "13px",
    textTransform: "uppercase",
    transition: "all 0.2s ease",
    paddingBottom: "4px",
  },
  Part2: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },
  searchContainer: {
    display: "flex",
    alignItems: "center",
  },
  searchInput: {
    transition: "all 0.4s ease",
    borderRadius: "20px",
    outline: "none",
    fontSize: "13px",
    border: "1px solid #ddd",
  },
  icon: {
    fontSize: "20px",
    cursor: "pointer",
    color: "#333",
  },
  cartWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  cartBadge: {
    position: "absolute",
    top: "-8px",
    right: "-10px",
    background: "#007bff",
    color: "white",
    fontSize: "9px",
    borderRadius: "50%",
    width: "16px",
    height: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  loginBtn: {
    padding: "8px 20px",
    backgroundColor: "#1a1a1a",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "13px",
    textDecoration: "none"
  },
};

export default Navbar;