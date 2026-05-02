/*import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [pendingTasks, setPendingTasks] = useState([]);

  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;
  
  const studentName = decoded?.name;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const scRes = await axios.get("https://localhost:7096/api/StudentCourse/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const myCourses = scRes.data.filter(sc => sc.studentName === studentName);
      setCourses(myCourses);

      const tasksRes = await axios.get("https://localhost:7096/api/TaskItem/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const myTasks = tasksRes.data.filter(task => myCourses.some(c => c.courseId === task.moduleId));
      setTasks(myTasks);

      const pending = myTasks.filter(task => task.status !== "Completed");
      setPendingTasks(pending);

    } catch (error) {
      console.log(error);
    }
  };

  const chartData = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        label: "Tasks",
        data: [tasks.length - pendingTasks.length, pendingTasks.length],
        backgroundColor: ["#28a745", "#ffc107"],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h2>Student Dashboard</h2>
        <div className="row mt-4">
          <div className="col-md-4">
            <div className="card text-white bg-primary mb-3">
              <div className="card-body">
                <h5 className="card-title">My Courses</h5>
                <p className="card-text">{courses.length} courses</p>
                <Link to="/mycourses" className="btn btn-light btn-sm">View</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success mb-3">
              <div className="card-body">
                <h5 className="card-title">My Tasks</h5>
                <p className="card-text">{tasks.length} tasks</p>
                <Link to="/tasks" className="btn btn-light btn-sm">View</Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-warning mb-3">
              <div className="card-body">
                <h5 className="card-title">Task Status</h5>
                <Pie data={chartData} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;*/



/*import React from 'react';
import TaskItemAppCRUD from './TaskItemAppCRUD';


const StudentDashboard = () => {
  return (
    <div>
      <h2>Student Dashboard</h2>
      <TaskItemAppCRUD role="Student" />
    </div>
  );
};

export default StudentDashboard;*/


import React from 'react';
import Navbar from './Navbar';
import TaskItemAppCRUD from './TaskItemAppCRUD';

const StudentDashboard = () => {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Student Dashboard</h2>
        <TaskItemAppCRUD role="Student" />
      </div>
    </div>
  );
};

export default StudentDashboard;