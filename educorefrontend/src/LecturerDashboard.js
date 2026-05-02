/*import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Row, Col, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


const LecturerDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [studentsPerCourse, setStudentsPerCourse] = useState([]);

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;
  const lecturerId = decoded?.id;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const coursesRes = await axios.get("https://localhost:7096/api/Courses/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const myCourses = coursesRes.data.filter(course => course.lecturerId === lecturerId);
      setCourses(myCourses);

      const tasksRes = await axios.get("https://localhost:7096/api/TaskItem/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const myTasks = tasksRes.data.filter(task => myCourses.some(course => course.id === task.moduleId));
      setTasks(myTasks);

      // Calculate students per course
      const scRes = await axios.get("https://localhost:7096/api/StudentCourse/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const countPerCourse = myCourses.map(course => {
        const count = scRes.data.filter(sc => sc.courseId === course.id).length;
        return { courseName: course.name, students: count };
      });
      setStudentsPerCourse(countPerCourse);

    } catch (error) {
      console.log(error);
    }
  };

  // Chart data for students per course
  const chartData = {
    labels: studentsPerCourse.map(c => c.courseName),
    datasets: [
      {
        label: "# of Students",
        data: studentsPerCourse.map(c => c.students),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h2>Lecturer Dashboard</h2>
        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card text-white bg-primary mb-3">
              <div className="card-body">
                <h5 className="card-title">My Courses</h5>
                <p className="card-text">{courses.length} courses</p>
                <Link to="/courses" className="btn btn-light btn-sm">Manage</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-body">
                <h5 className="card-title">My Tasks</h5>
                <p className="card-text">{tasks.length} tasks</p>
                <Link to="/taskitems" className="btn btn-light btn-sm">Manage</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-warning mb-3">
              <div className="card-body">
                <h5 className="card-title">Students per Course</h5>
                <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LecturerDashboard;*/






/*import React from 'react';
import TaskItemAppCRUD from './TaskItemAppCRUD';

const LecturerDashboard = () => {
  return (
    <div>
      <h2>Lecturer Dashboard</h2>
      <TaskItemAppCRUD role="Lecturer" />
    </div>
  );
};

export default LecturerDashboard;*/

import React from 'react';
import Navbar from './Navbar';
import TaskItemAppCRUD from './TaskItemAppCRUD';

const LecturerDashboard = () => {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Lecturer Dashboard</h2>
        <TaskItemAppCRUD role="Lecturer" />
      </div>
    </div>
  );
};

export default LecturerDashboard;