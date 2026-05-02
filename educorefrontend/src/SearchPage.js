/*import React, { useState, useEffect, Fragment } from "react";
import axios from "axios";
import Table from 'react-bootstrap/Table';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Button } from "react-bootstrap";

const SearchPage = () => {
  const [entityType, setEntityType] = useState("students"); // 'students' or 'lecturers'
  const [data, setData] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [entityType]);

  const fetchData = () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    const url =
      entityType === "students"
        ? "https://localhost:7096/api/Students/GetAll"
        : "https://localhost:7096/api/Lecturer/GetAll";

    axios.get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        toast.error("Error fetching data");
        setLoading(false);
      });
  };

  const filteredData = data.filter(item => {
    const fields = entityType === "students"
      ? [item.studentNumber, item.name, item.surname]
      : [item.staffNumber, item.name, item.surname];
    return fields.some(f => f.toLowerCase().includes(query.toLowerCase()));
  });

  return (
    <Fragment>
      <ToastContainer />
      <div className="d-flex mb-3">
        <Button
          variant={entityType === "students" ? "primary" : "outline-primary"}
          className="me-2"
          onClick={() => setEntityType("students")}
        >
          Students
        </Button>
        <Button
          variant={entityType === "lecturers" ? "primary" : "outline-primary"}
          onClick={() => setEntityType("lecturers")}
        >
          Lecturers
        </Button>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder={`Search ${entityType} by number, name, or surname`}
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>{entityType === "students" ? "Student Number" : "Staff Number"}</th>
            <th>Name</th>
            <th>Surname</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={4}>Loading...</td></tr>
          ) : (
            filteredData.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{entityType === "students" ? item.studentNumber : item.staffNumber}</td>
                <td>{item.name}</td>
                <td>{item.surname}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Fragment>
  );
};

export default SearchPage;*/

import React, { useState, useEffect, Fragment } from "react";
import axios from "axios";
import Table from 'react-bootstrap/Table';
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const navigate = useNavigate(); 

  const [entityType, setEntityType] = useState("students"); // 'students' or 'lecturers'
  const [data, setData] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [entityType]);

  const fetchData = () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("You are not logged in!");
      navigate("/")
      return;
    }

    const url =
      entityType === "students"
        ? "https://localhost:7096/api/Students/GetAll"
        : "https://localhost:7096/api/Lecturer/GetAll";

    axios.get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        if (err.response && err.response.status === 401) {
          toast.error("Unauthorized. Redirecting to login...");
          navigate= "/";
        } else {
          toast.error("Error fetching data");
        }
        setLoading(false);
      });
  };

  const filteredData = data.filter(item => {
    const fields = entityType === "students"
      ? [item.studentNumber, item.name, item.surname]
      : [item.staffNumber, item.name, item.surname];
    return fields.some(f => f.toLowerCase().includes(query.toLowerCase()));
  });

  return (
    <Fragment>
      <ToastContainer />
      <div className="d-flex mb-3">
        <Button
          variant={entityType === "students" ? "primary" : "outline-primary"}
          className="me-2"
          onClick={() => setEntityType("students")}
        >
          Students
        </Button>
        <Button
          variant={entityType === "lecturers" ? "primary" : "outline-primary"}
          onClick={() => setEntityType("lecturers")}
        >
          Lecturers
        </Button>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder={`Search ${entityType} by number, name, or surname`}
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>{entityType === "students" ? "Student Number" : "Staff Number"}</th>
            <th>Name</th>
            <th>Surname</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={4}>Loading...</td></tr>
          ) : (
            filteredData.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{entityType === "students" ? item.studentNumber : item.staffNumber}</td>
                <td>{item.name}</td>
                <td>{item.surname}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </Fragment>
  );
};

export default SearchPage;