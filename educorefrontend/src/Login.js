/*import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      
      const response = await axios.post("https://localhost:7096/api/Auth/login", {
        email: email,
        password: password,
      });

      localStorage.setItem("token", response.data.token);

      
      alert("Login successful!");
      window.location.href = "/Dashboard";
      window.location.href = "/Navbar";
      window.location.href = "/students";
      window.location.href = "/lecturer";
      window.location.href = "/Course";
      window.location.href = "/Module";
      window.location.href = "/StudentCourse";
      window.location.href = "/TaskItem";

    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid email or password");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto", marginTop: "100px" }}>
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div style={{ marginTop: "10px" }}>
          <label>Password:</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button style={{ marginTop: "20px" }} className="btn btn-primary" type="submit">
          Login
        </button>
      </form>
    </div>

  );
}

export default Login;*/



import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("https://localhost:7096/api/Auth/login", {
        email,
        password,
      });

      const token = response.data.token;
      localStorage.setItem("token", token);

      // Decode JWT to get the role
      const decoded = JSON.parse(atob(token.split(".")[1]));
      const role = decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      localStorage.setItem("role", role);

      // Navigate based on role
      if (role === "Admin") navigate("/Admin");
      else if (role === "Lecturer") navigate("/lecturer");
      else if (role === "Student") navigate("/student");
      else navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error.response?.data || error.message);
      alert("Invalid email or password");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "auto",
        marginTop: "100px",
        backgroundColor: "#001f3f", // 🔵 dark blue background added
        padding: "30px",
        borderRadius: "10px",
        color: "white",
      }}
    >
      <h1
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "32px",
          color: "LightBlue",
          margin: "16px 0",
          textAlign: "center",
        }}
      >
        Welcome to our Educore LMS
      </h1>

      <br />
      <h3 style ={{
        testAlign: "center"

      }}>Login details</h3>

      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: "10px", 
                     
        }}>
          <label>Password:</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          style={{ marginTop: "20px" }}
          className="btn btn-primary"
          type="submit"
          textAlign="center"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;

