import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./component/Navbar/Navbar";
import Footer from "./component/footer/footer";
import Home from "./pages/home/home";
import Login from "./pages/Auth/Login";
import Signup from "./pages/Auth/Signup";
import AdminAddProduct from "./admin/AdminPages/AdminAddProducts.jsx";
import Dashboard from "./admin/AdminPages/Dashboard.js";
import AdminRoute from "./pages/Auth/AdminRoute.jsx";
import AboutUs from "./pages/aboutUs/AboutUs";
import { AuthProvider } from "./context/AuthContext";



function AppContent() {
  const location = useLocation();
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Navigate to="/" />} />
        <Route path="/admin/add-product" element={
          <AdminRoute>
            <AdminAddProduct />
          </AdminRoute>
        } />
        <Route path="/admin/dashboard" element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        } />
        <Route path="/aboutUs" element={<AboutUs />} />
      </Routes>
      {location.pathname !== '/admin/dashboard' && <Footer />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;

