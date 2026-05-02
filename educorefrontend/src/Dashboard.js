/*import React from "react";

const Dashboard = () => {
  const role = (localStorage.getItem("role") || "").trim().toLowerCase();

  let dashboardContent;

  if (role === "admin") {
    dashboardContent = (
      <div>
        <h2>Welcome to Admin Dashboard</h2>
        { Add admin-specific content here }
      </div>
    );
  } else if (role === "lecturer") {
    dashboardContent = (
      <div>
        <h2>Welcome to Lecturer Dashboard</h2>
        { Add lecturer-specific content here }
      </div>
    );
  } else if (role === "student") {
    dashboardContent = (
      <div>
        <h2>Welcome to Student Dashboard</h2>
        { Add student-specific content here }
      </div>
    );
  } else {
    dashboardContent = <div>Unauthorized Access</div>;
  }

  return (
    <div>
      <nav style={{ background: "#333", color: "#fff", padding: "10px" }}>
        <h3>Navbar</h3>
      </nav>
      <div className="container" style={{ marginTop: "20px" }}>
        {dashboardContent}
      </div>
    </div>
  );
};

export default Dashboard;*/
import React from 'react';
import { Navigate } from 'react-router-dom';

const Dashboard = () => {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/" />;

  const decoded = JSON.parse(atob(token.split(".")[1]));
  const role = decoded.role || "Student"; // Replace with real claim

  if (role === "Admin") return <Navigate to="/admin" />;
  if (role === "Lecturer") return <Navigate to="/lecturer" />;
  if (role === "Student") return <Navigate to="/student" />;

  return <div>Unknown role</div>;
};

export default Dashboard;

