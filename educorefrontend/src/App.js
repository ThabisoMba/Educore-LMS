/*import logo from './logo.svg';
import React from 'react';
import { BrowserRouter as Router, Routes, Route,Navigate } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Dashboard from "./Dashboard";
import AdminDashboard from "./AdminDashboard";
import LecturerDashboard from "./LecturerDashboard";
import StudentDashboard from "./StudentDashboard";
import EducoreAppCRUD from './EducoreAppCRUD';
import LectureAppCRUD from './LecturerAppCRUD';
import CourseAppCRUD from './CourseAppCRUD';
import ModuleAppCRUD from './ModuleAppCRUD';
import StudentCourseAppCRUD from './StudentCourseAppCRUD';
import TaskItemAppCRUD from './TaskItemAppCRUD';


function App() {
  return (
    <div className="App">
      <EducoreAppCRUD/>
    </div>
    <Router>
      <div className="App">
        <Routes>
    <Route path="/" element={<Login />} />
    <Route path="/dashboard" element={<Dashboard/>} />
    
    <Route path="/lecturer" element={<LecturerDashboard />}/>
    <Route path="/student" element={<StudentDashboard/>}/>
    <Route path="/Admin" element={<AdminDashboard/>}/>

    <Route path="*" element={<Navigate to="/login" />} />
      

    <Route path="/students" element={<EducoreAppCRUD />} />
    <Route path="/lecturer" element={<LectureAppCRUD />} />
    <Route path="/Course" element={<CourseAppCRUD />} />
    <Route path="/Module" element={<ModuleAppCRUD />} />
    <Route path="/StudentCourse" element={<StudentCourseAppCRUD />} />
    <Route path="/TaskItem" element={<TaskItemAppCRUD />} />
  
    </Routes>
    </div>
    </Router>
  );
}

export default App;*/
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import About from './About';
import Navbar from './Navbar';
import SearchPage from './SearchPage';
import Dashboard from './Dashboard';
import AdminDashboard from './AdminDashboard';
import LecturerDashboard from './LecturerDashboard';
import StudentDashboard from './StudentDashboard';
import EducoreAppCRUD from './EducoreAppCRUD';
import LectureAppCRUD from './LecturerAppCRUD';
import CourseAppCRUD from './CourseAppCRUD';
import ModuleAppCRUD from './ModuleAppCRUD';
import StudentCourseAppCRUD from './StudentCourseAppCRUD';
import TaskItemAppCRUD from './TaskItemAppCRUD';
import LecturerCourseAppCRUD from './LecturerCourseAppCRUD';
import UsersList from './UsersList';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
         
        {/* Dashboards */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/lecturer" element={<LecturerDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/about" element={<><Navbar /><About /></>} />

        {/* Admin CRUD routes */}
        <Route path="/searchpage" element={<SearchPage />} />
        <Route path="/students" element={<EducoreAppCRUD />} />
        <Route path="/lecturers" element={<LectureAppCRUD />} />
        <Route path="/courses" element={<CourseAppCRUD />} />
        <Route path="/modules" element={<ModuleAppCRUD />} />
        <Route path="/studentcourses" element={<StudentCourseAppCRUD />} />
        <Route path="/lecturercourses" element={<LecturerCourseAppCRUD />} />
        <Route path="/userslist" element={<UsersList />} />

        {/* TaskItem route for both Lecturer and Student */}
        <Route path="/tasks" element={<TaskItemAppCRUD />} />

        {/* Redirect unknown paths */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;