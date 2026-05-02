/*import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // Get the logged-in user's role
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/"); // back to login
  };

  return (
    <nav
      style={{
        backgroundColor: "#001f3f", // dark blue
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
     /* {/* App Name / Logo }*/
     /* <div style={{ fontSize: "22px", fontWeight: "bold" }}>Educore App</div>

      /*{/* Menu Links }*/
     /* <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/about" style={linkStyle}>About</Link>

        /*{/* Role-based menu }*/
       /* {role === "Admin" && <Link to="/admin" style={linkStyle}>Admin Dashboard</Link>}
        {role === "Lecturer" && <Link to="/lecturer" style={linkStyle}>Lecturer Dashboard</Link>}
        {role === "Student" && <Link to="/student" style={linkStyle}>Student Dashboard</Link>}

        <button onClick={handleLogout} style={logoutButtonStyle}>Logout</button>
      </div>
    </nav>
  );
}

// 🔹 Reusable styles
const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  fontSize: "16px",
};

const logoutButtonStyle = {
  backgroundColor: "#FF4136",
  color: "white",
  border: "none",
  borderRadius: "5px",
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Navbar;*/



import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  return (
    <nav
      style={{
        backgroundColor: "#001f3f", // dark blue
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      {/* App Logo / Name */}
      <div style={{ fontSize: "22px", fontWeight: "bold" }}>Educore App</div>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <NavLink
          to="/about"
          style={({ isActive }) => ({
            ...linkStyle,
            borderBottom: isActive ? "2px solid lightblue" : "none",
          })}
        >
          About
        </NavLink>

        {role === "Admin" && (
          <NavLink
            to="/admin"
            style={({ isActive }) => ({
              ...linkStyle,
              borderBottom: isActive ? "2px solid lightblue" : "none",
            })}
          >
            Admin Dashboard
          </NavLink>
        )}

        {role === "Lecturer" && (
          <NavLink
            to="/lecturer"
            style={({ isActive }) => ({
              ...linkStyle,
              borderBottom: isActive ? "2px solid lightblue" : "none",
            })}
          >
            Lecturer Dashboard
          </NavLink>
        )}

        {role === "Student" && (
          <NavLink
            to="/student"
            style={({ isActive }) => ({
              ...linkStyle,
              borderBottom: isActive ? "2px solid lightblue" : "none",
            })}
          >
            Student Dashboard
          </NavLink>
        )}

        <button onClick={handleLogout} style={logoutButtonStyle}>
          Logout
        </button>
      </div>
    </nav>
  );
}

// 🔹 Base link style
const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
  fontSize: "16px",
  paddingBottom: "4px",
  transition: "border-bottom 0.2s ease-in-out",
};

// 🔹 Logout button
const logoutButtonStyle = {
  backgroundColor: "#FF4136",
  color: "white",
  border: "none",
  borderRadius: "5px",
  padding: "6px 12px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Navbar;