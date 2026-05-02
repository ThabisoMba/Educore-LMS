/*import React, { useState, useEffect } from "react";
import axios from "axios";

const UsersList = () => {
  const [students, setStudents] = useState([]);
  const [lecturers, setLecturers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("https://localhost:7096/api/Students/GetAll", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setStudents(res.data));

    axios.get("https://localhost:7096/api/Lecturer/GetAll", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setLecturers(res.data));
  }, []);

  return (
    <div>
      <h2>Students</h2>
      <ul>{students.map(s => <li key={s.id}>{s.name} {s.surname}</li>)}</ul>

      <h2>Lecturers</h2>
      <ul>{lecturers.map(l => <li key={l.id}>{l.name} {l.surname}</li>)}</ul>
    </div>
  );
};

export default UsersList; */




import React, { useState, useEffect } from "react";
import axios from "axios";

import { FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa"; // icons

const UsersList = () => {
  const [students, setStudents] = useState([]);
  const [lecturers, setLecturers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("https://localhost:7096/api/Students/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setStudents(res.data))
      .catch((err) => console.error("Error fetching students:", err));

    axios
      .get("https://localhost:7096/api/Lecturer/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setLecturers(res.data))
      .catch((err) => console.error("Error fetching lecturers:", err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Users Overview</h2>

      <div className="row">
        {/* Students Box */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-lg border-primary">
            <div className="card-header bg-primary text-white d-flex align-items-center">
              <FaUserGraduate size={24} className="me-2" />
              <h5 className="mb-0">Students</h5>
            </div>
            <div className="card-body">
              {students.length === 0 ? (
                <p className="text-muted">No students found.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {students.map((s) => (
                    <li key={s.id} className="list-group-item">
                      {s.name} {s.surname}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {/* Lecturers Box */}
        <div className="col-md-6 mb-4">
          <div className="card shadow-lg border-success">
            <div className="card-header bg-success text-white d-flex align-items-center">
              <FaChalkboardTeacher size={24} className="me-2" />
              <h5 className="mb-0">Lecturers</h5>
            </div>
            <div className="card-body">
              {lecturers.length === 0 ? (
                <p className="text-muted">No lecturers found.</p>
              ) : (
                <ul className="list-group list-group-flush">
                  {lecturers.map((l) => (
                    <li key={l.id} className="list-group-item">
                      {l.name} {l.surname}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsersList;


/*import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UsersList.css"; // We'll style boxes here

const UsersList = () => {
  const [students, setStudents] = useState([]);
  const [lecturers, setLecturers] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [filteredLecturers, setFilteredLecturers] = useState([]);
  const [searchStudent, setSearchStudent] = useState("");
  const [searchLecturer, setSearchLecturer] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("https://localhost:7096/api/Students/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setStudents(res.data);
        setFilteredStudents(res.data);
      })
      .catch((err) => console.error("Error fetching students:", err));

    axios
      .get("https://localhost:7096/api/Lecturer/GetAll", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setLecturers(res.data);
        setFilteredLecturers(res.data);
      })
      .catch((err) => console.error("Error fetching lecturers:", err));
  }, []);

  // 🔍 Search functions
  const handleSearchStudent = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchStudent(query);
    const filtered = students.filter(
      (s) =>
        s.studentNumber?.toString().toLowerCase().includes(query) ||
        s.name?.toLowerCase().includes(query) ||
        s.surname?.toLowerCase().includes(query)
    );
    setFilteredStudents(filtered);
  };

  const handleSearchLecturer = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchLecturer(query);
    const filtered = lecturers.filter(
      (l) =>
        l.staffNumber?.toString().toLowerCase().includes(query) ||
        l.name?.toLowerCase().includes(query) ||
        l.surname?.toLowerCase().includes(query)
    );
    setFilteredLecturers(filtered);
  };

  return (
    <div className="users-container">
      <h2 className="dashboard-title">Users List</h2>

      {/* 🔍 Search Students *}
      <div className="search-section">
        <h3>Search Students</h3>
        <input
          type="text"
          placeholder="Search by student number, name or surname..."
          value={searchStudent}
          onChange={handleSearchStudent}
          className="search-input"
        />
      </div>

      {/* 🧑‍🎓 Students Box *}
      <div className="user-box">
        <h3>Students</h3>
        <div className="user-list">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <div key={s.id} className="user-card">
                <p>
                  <strong>{s.name} {s.surname}</strong>
                </p>
                <p>Student No: {s.studentNumber}</p>
              </div>
            ))
          ) : (
            <p>No students found.</p>
          )}
        </div>
      </div>

      {/* 🔍 Search Lecturers }
      <div className="search-section">
        <h3>Search Lecturers</h3>
        <input
          type="text"
          placeholder="Search by staff number, name or surname..."
          value={searchLecturer}
          onChange={handleSearchLecturer}
          className="search-input"
        />
      </div>

      {/* 👨‍🏫 Lecturers Box }
      <div className="user-box">
        <h3>Lecturers</h3>
        <div className="user-list">
          {filteredLecturers.length > 0 ? (
            filteredLecturers.map((l) => (
              <div key={l.id} className="user-card">
                <p>
                  <strong>{l.name} {l.surname}</strong>
                </p>
                <p>Staff No: {l.staffNumber}</p>
              </div>
            ))
          ) : (
            <p>No lecturers found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UsersList;*/