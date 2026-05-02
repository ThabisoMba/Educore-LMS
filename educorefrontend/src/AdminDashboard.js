/*<Col className="mb-2">
          <Button variant="primary" block onClick={() => navigate("/tasks")}>
            Manage Tasks
          </Button>
        </Col>*/



/*import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Row, Col } from 'react-bootstrap';
import Navbar from './Navbar';

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (

    
    <Container className="mt-5">
      <h2>Admin Dashboard</h2>
      <p>Manage all entities below:</p>
      <Row className="mt-4">
        <Col className="mb-2">
          <Button variant="primary" block onClick={() => navigate("/students")}>
            Manage Students
          </Button>
        </Col>
        <Col className="mb-2">
          <Button variant="primary" block onClick={() => navigate("/lecturers")}>
            Manage Lecturers
          </Button>
        </Col>
        <Col className="mb-2">
          <Button variant="primary" block onClick={() => navigate("/courses")}>
            Manage Courses
          </Button>
        </Col>
        <Col className="mb-2">
          <Button variant="primary" block onClick={() => navigate("/modules")}>
            Manage Modules
          </Button>
        </Col>
        <Col className="mb-2">
          <Button variant="primary" block onClick={() => navigate("/studentcourses")}>
            Manage Student-Course Assignments
          </Button>
        </Col>
        
      </Row>
    </Container>
  );
};

export default AdminDashboard;*/





/*import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Row, Col } from 'react-bootstrap';
import Navbar from './Navbar';

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />
      <Container className="mt-5">
        <h2>Admin Dashboard</h2>
        <p>Manage all entities below:</p>

        <Row className="mt-4 g-3">
          <Col xs={12} md={6} lg={4}>
            <Button
              variant="primary"
              className="w-100"
              onClick={() => navigate("/students")}
            >
              Manage Students
            </Button>
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Button
              variant="primary"
              className="w-100"
              onClick={() => navigate("/lecturers")}
            >
              Manage Lecturers
            </Button>
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Button
              variant="primary"
              className="w-100"
              onClick={() => navigate("/courses")}
            >
              Manage Courses
            </Button>
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Button
              variant="primary"
              className="w-100"
              onClick={() => navigate("/modules")}
            >
              Manage Modules
            </Button>
          </Col>

          <Col xs={12} md={6} lg={4}>
            <Button
              variant="primary"
              className="w-100"
              onClick={() => navigate("/studentcourses")}
            >
              Manage Student-Course 
            </Button>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminDashboard;*/



import React from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import Navbar from "./Navbar";
import { FaUserGraduate, FaChalkboardTeacher, FaBook, FaLayerGroup, FaTasks } from "react-icons/fa";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const entities = [
    { name: "Students", icon: <FaUserGraduate size={40} />, route: "/students", color: "#1976d2" },
    { name: "Lecturers", icon: <FaChalkboardTeacher size={40} />, route: "/lecturers", color: "#0d47a1" },
    { name: "Courses", icon: <FaBook size={40} />, route: "/courses", color: "#1565c0" },
    { name: "Modules", icon: <FaLayerGroup size={40} />, route: "/modules", color: "#1e88e5" },
    { name: "Student-Course", icon: <FaTasks size={40} />, route: "/studentcourses", color: "#2196f3" },
    { name: "Lecturer-Course", icon: <FaTasks size={40} />, route: "/lecturercourses", color: "#2196f3"},
    { name: "Users-List", icon: <FaTasks size={40} />, route:"/userslist", color: "#0d47a1"}, 
    { name: "Search-Page", icon:< FaSearch size={40} />, route:"/searchpage",color:"#1e88e5" }
  ];

  return (
    <>
    {/*Add Navbar */}
    <Navbar />
    <Container className="mt-5">
      <h2>Admin Dashboard</h2>
      <p>Manage all entities below:</p>
      <Row className="mt-4 g-4" xs={1} sm={2} md={3} lg={3} xl={3} >
        {entities.map((entity, index) => (
          <Col key={index}>
            <Card
              style={{
                cursor: "pointer",
                backgroundColor: entity.color,
                color: "white",
                textAlign: "center",
                padding: "30px 0",
                fontWeight: "600",
                fontSize: "18px",
                borderRadius: "12px",
                boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onClick={() => navigate(entity.route)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.2)";
              }}
            >
              <div>{entity.icon}</div>
              <div style={{ marginTop: "10px" }}>{entity.name}</div>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
    </>
  );
};

export default AdminDashboard;