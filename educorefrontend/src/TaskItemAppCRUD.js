/*import React,{useState, useEffect, Fragment} from "react";
import 'bootstrap/dist/css/bootstrap.css';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


const TaskItemAppCRUD = () =>
{
  const [show, setShow] = useState(false);
  const [loading,setLoading] = useState(false);
  

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const[taskName,setTaskName] = useState('')
  const[dueDate,setDueDate] = useState('')
  const[status,setStatus] = useState('')
  const[moduleId,setModuleID]= useState('')
  


  const[EditID,setEditID] = useState('') 
  const[EditTaskName,setEditTaskName] = useState('')
  const[EditDueDate,setEditDueDate] = useState('')
  const[EditStatus,setEditStatus] = useState('')
  const[EditModuleID,setEditModuleID] = useState('')
  



  
    
    const[data,setData] =useState([]);
    useEffect(() =>
    {
        getTaskItemData();  
    },[]
    );
    
    const getTaskItemData = () =>
    {
      
      setLoading(true);
      const token = localStorage.getItem("token");
      axios.get('https://localhost:7096/api/TaskItem/GetAll',{
        headers:{Authorization:`Bearer ${token}`},
      })
      .then((result)=>
      {setData(result.data);
        setLoading(false);
      })
      .catch((error) =>{
        console.log(error);
        setLoading(false);
      })
     
    }

    const handleSave = () =>
    {
         const token = localStorage.getItem("token");
         const url = 'https://localhost:7096/api/TaskItem/Add'
         const data = {
          
                "taskName" : taskName,
                "dueDate" : dueDate,
                "status" : status,
                 "moduleId":moduleId,
                   

         }
         axios.post(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getTaskItemData();
          clear();
          toast.success('task item successfully Added!');
         })
         .catch((error)=> {
        console.log(error);
         toast.error("Error adding task item");
         })
    }
    const clear = ()=>{
      setTaskName('');
      setDueDate('');
      setStatus('');
      setModuleID('');
      setEditID('');
      setEditTaskName('');
      setEditDueDate('');
      setEditStatus('');
      setEditModuleID('');
      
    }

    const handleEdit = (id) =>
      { 
        const token = localStorage.getItem("token");
        handleShow();
        axios.get('https://localhost:7096/api/TaskItem/GetById/' + id, {
          headers:{Authorization:`Bearer ${token}`},
        })
        .then((result)=>
        {
          setEditTaskName(result.data.taskName);
          setEditDueDate(result.data.dueDate);
          setEditStatus(result.data.status);
          setEditModuleID(result.data.moduleId);
          setEditID(id);
        })
        .catch((error)=>
        {
          console.log(error);
        })
      }
      const handleUpdate = ()=>
      {
        const token = localStorage.getItem("token");
         const url = 'https://localhost:7096/api/TaskItem/Update/' + EditID;
         const data = {
                    "id":EditID,
                    "taskName":EditTaskName,
                    "dueDate" :EditDueDate,
                    "status" : EditStatus,
                    "moduleId":EditModuleID,
                    

         }
         axios.put(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getTaskItemData();
          clear();
          toast.success('task item Successfully Updated!');
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error updating task item");
          
         })
      }

    const handleDelete = (id) =>
      {  
        if(window.confirm("Are you sure to want to delete this task item?") ==true)
          {
            const token = localStorage.getItem("token");
         axios.delete('https://localhost:7096/api/TaskItem/Delete/' +id, {
          headers: {Authorization:`Bearer ${token}`},
         })
         .then((result)=>{
          if(result.status===200 || result.status ===204){
            toast.success('task item  Successfully Deleted!');
            getTaskItemData();
          }
          else{
            toast.warn('Unexpected response from server');
            getTaskItemData();
          }
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error deleting task item");
         });
        }
      }

    return (
        <Fragment>
          <ToastContainer/>
          <br></br>
          <Container>
      <Row>
        <Col>
        <input type="text" className="form-control" placeholder=" Enter Task Name"
        value={taskName} onChange={(e)=> setTaskName(e.target.value)}/>
        </Col>
        <Col>
        <input type="date" className="form-control" placeholder="Enter Due Date"
        value={dueDate} onChange={(e)=> setDueDate(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Status"
        value={status} onChange={(e)=> setStatus(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter ModuleId"
        value={moduleId} onChange={(e)=> setModuleID (e.target.value) }/>
        </Col>
        <Col>
        <Button className ="btn btn-primary" onClick={()=> handleSave()}>Submit</Button>
        </Col>
        

      </Row>
    </Container>
    <br></br>

         <Table striped bordered hover >
      <thead>
        <tr>
          <th>#</th>
         
          <th>task Name</th>
          <th>Due Date</th>
          <th>Status</th>
          <th>Module Id</th>
          <th>Actions</th>
        </tr>
      </thead>
         
      <tbody>
        {data && data.length > 0 ? (
         data.map((item, index) => {
          return (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.taskName}</td>
          <td>{item.dueDate}</td>
          <td>{item.status}</td>
          <td>{item.moduleId}</td>
          <td colSpan={2}>
            <button className="btn btn-primary" onClick={() => handleEdit(item.id)}>Edit</button>{" "}
            <button className="btn btn-danger" onClick={() => handleDelete(item.id)}>Delete</button>
          </td>
        </tr>
      
          )})
         ) : 
  'Loading...'}
 </tbody>
    </Table>
    <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit task item details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
        
         <Col>
        <input type="text" className="form-control" placeholder=" Enter Task Name"
        value={EditTaskName} onChange={(e)=> setEditTaskName(e.target.value)}/>
        </Col>
        <Col>
        <input type="date" className="form-control" placeholder="Enter Name"
        value={EditDueDate} onChange={(e)=> setEditDueDate(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Status"
        value={EditStatus} onChange={(e)=> setEditStatus(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Module Id"
        value={EditModuleID} onChange={(e)=> setEditModuleID(e.target.value)} />
        </Col>
        

      </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
        </Fragment>
    )

}
export default TaskItemAppCRUD;*/
/*import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Row, Col, Container } from "react-bootstrap";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const TaskItemAppCRUD = ({ role }) => {
  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("");
  const [moduleId, setModuleID] = useState("");

  const [editID, setEditID] = useState("");
  const [editTaskName, setEditTaskName] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [editStatus, setEditStatus] = useState("");
  const [editModuleID, setEditModuleID] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    getTaskItemData();
  }, []);

  const getTaskItemData = () => {
    axios.get('https://localhost:7096/api/TaskItem/GetAll', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setData(res.data))
    .catch(err => console.log(err));
  };

  const clear = () => {
    setTaskName(''); setDueDate(''); setStatus(''); setModuleID('');
    setEditID(''); setEditTaskName(''); setEditDueDate(''); setEditStatus(''); setEditModuleID('');
  };

  const handleSave = () => {
    axios.post('https://localhost:7096/api/TaskItem/Add', { taskName, dueDate, status, moduleId }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => { getTaskItemData(); clear(); toast.success("Task Added!"); })
    .catch(err => { console.log(err); toast.error("Error adding task"); });
  };

  const handleEdit = (item) => {
    setShow(true);
    setEditID(item.id);
    setEditTaskName(item.taskName);
    setEditDueDate(item.dueDate);
    setEditStatus(item.status);
    setEditModuleID(item.moduleId);
  };

  const handleUpdate = () => {
    const dataToUpdate = role === "Student" ? { id: editID, status: editStatus } : { id: editID, taskName: editTaskName, dueDate: editDueDate, status: editStatus, moduleId: editModuleID };
    axios.put(`https://localhost:7096/api/TaskItem/Update/${editID}`, dataToUpdate, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => { getTaskItemData(); clear(); toast.success("Task Updated!"); setShow(false); })
      .catch(err => { console.log(err); toast.error("Error updating task"); });
  };

  const handleDelete = (id) => {
    if (role !== "Lecturer") return;
    if (!window.confirm("Are you sure?")) return;
    axios.delete(`https://localhost:7096/api/TaskItem/Delete/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => { getTaskItemData(); toast.success("Task Deleted!"); })
      .catch(err => { console.log(err); toast.error("Error deleting task"); });
  };

  return (
    <Fragment>
      <ToastContainer />
      {role === "Lecturer" &&
        <Container>
          <Row className="mt-3 mb-2">
            <Col><input type="text" placeholder="Task Name" className="form-control" value={taskName} onChange={e => setTaskName(e.target.value)} /></Col>
            <Col><input type="date" placeholder="Due Date" className="form-control" value={dueDate} onChange={e => setDueDate(e.target.value)} /></Col>
            <Col><input type="text" placeholder="Status" className="form-control" value={status} onChange={e => setStatus(e.target.value)} /></Col>
            <Col><input type="text" placeholder="Module Id" className="form-control" value={moduleId} onChange={e => setModuleID(e.target.value)} /></Col>
            <Col><Button onClick={handleSave}>Add Task</Button></Col>
          </Row>
        </Container>
      }

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Task Name</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Module Id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={item.id}>
              <td>{idx + 1}</td>
              <td>{item.taskName}</td>
              <td>{item.dueDate}</td>
              <td>{item.status}</td>
              <td>{item.moduleId}</td>
              <td>
                <Button size="sm" onClick={() => handleEdit(item)}>Edit</Button>{' '}
                {role === "Lecturer" && <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)}>Delete</Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{role === "Student" ? "Update Task Status" : "Edit Task"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            {role === "Lecturer" && <Col><input type="text" className="form-control" placeholder="Task Name" value={editTaskName} onChange={e => setEditTaskName(e.target.value)} /></Col>}
            {role === "Lecturer" && <Col><input type="date" className="form-control" placeholder="Due Date" value={editDueDate} onChange={e => setEditDueDate(e.target.value)} /></Col>}
            <Col><input type="text" className="form-control" placeholder="Status" value={editStatus} onChange={e => setEditStatus(e.target.value)} /></Col>
            {role === "Lecturer" && <Col><input type="text" className="form-control" placeholder="Module Id" value={editModuleID} onChange={e => setEditModuleID(e.target.value)} /></Col>}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Close</Button>
          <Button variant="primary" onClick={handleUpdate}>Save</Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default TaskItemAppCRUD;*/




/*import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Row, Col, Container } from "react-bootstrap";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const TaskItemAppCRUD = ({ role }) => {
  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);

  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("0");
  const [moduleId, setModuleID] = useState("");

  const [editID, setEditID] = useState("");
  const [editTaskName, setEditTaskName] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [editStatus, setEditStatus] = useState("0");
  const [editModuleID, setEditModuleID] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    getTaskItemData();
  }, []);

  const getTaskItemData = () => {
    axios.get('https://localhost:7096/api/TaskItem/GetAll', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setData(res.data))
    .catch(err => console.log(err));
  };

  const clear = () => {
    setTaskName(''); setDueDate(''); setStatus("0"); setModuleID('');
    setEditID(''); setEditTaskName(''); setEditDueDate(''); setEditStatus("0"); setEditModuleID('');
  };

  const handleSave = () => {
    if(role !== "Lecturer") return;
    axios.post('https://localhost:7096/api/TaskItem/Add', 
      { taskName, dueDate, status: parseInt(status), moduleId: parseInt(moduleId) }, 
      { headers: { Authorization: `Bearer ${token}` } }
    )
    .then(() => { getTaskItemData(); clear(); toast.success("Task Added!"); })
    .catch(err => { console.log(err); toast.error("Error adding task"); });
  };

  const handleEdit = (item) => {
    setShow(true);
    setEditID(item.id);
    setEditTaskName(item.taskName);
    setEditDueDate(item.dueDate.slice(0,10)); // format for input type="date"
    setEditStatus(item.status.toString());
    setEditModuleID(item.moduleId.toString());
  };

  const handleUpdate = () => {
    const dataToUpdate = role === "Student" 
      ? { status: parseInt(editStatus) } 
      : { taskName: editTaskName, dueDate: editDueDate, status: parseInt(editStatus), moduleId: parseInt(editModuleID) };

    axios.put(`https://localhost:7096/api/TaskItem/Update/${editID}`, dataToUpdate, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => { getTaskItemData(); clear(); toast.success("Task Updated!"); setShow(false); })
      .catch(err => { console.log(err); toast.error("Error updating task"); });
  };

  const handleDelete = (id) => {
    if (role !== "Lecturer") return;
    if (!window.confirm("Are you sure?")) return;
    axios.delete(`https://localhost:7096/api/TaskItem/Delete/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => { getTaskItemData(); toast.success("Task Deleted!"); })
      .catch(err => { console.log(err); toast.error("Error deleting task"); });
  };

  return (
    <Fragment>
      <ToastContainer />
      {role === "Lecturer" &&
        <Container className="mt-3 mb-2">
          <Row>
            <Col><input type="text" placeholder="Task Name" className="form-control" value={taskName} onChange={e => setTaskName(e.target.value)} /></Col>
            <Col><input type="date" className="form-control" value={dueDate} onChange={e => setDueDate(e.target.value)} /></Col>
            <Col><select className="form-control" value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="0">Not Started</option>
              <option value="1">In Progress</option>
              <option value="2">Completed</option>
            </select></Col>
            <Col><input type="number" className="form-control" placeholder="Module Id" value={moduleId} onChange={e => setModuleID(e.target.value)} /></Col>
            <Col><Button onClick={handleSave}>Add Task</Button></Col>
          </Row>
        </Container>
      }

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Task Name</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Module Id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={item.id}>
              <td>{idx + 1}</td>
              <td>{item.taskName}</td>
              <td>{new Date(item.dueDate).toLocaleDateString()}</td>
              <td>{["Not Started","In Progress","Completed"][item.status]}</td>
              <td>{item.moduleId}</td>
              <td>
                <Button size="sm" onClick={() => handleEdit(item)}>Edit</Button>{' '}
                {role === "Lecturer" && <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)}>Delete</Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{role === "Student" ? "Update Task Status" : "Edit Task"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            {role === "Lecturer" && <Col><input type="text" className="form-control" placeholder="Task Name" value={editTaskName} onChange={e => setEditTaskName(e.target.value)} /></Col>}
            {role === "Lecturer" && <Col><input type="date" className="form-control" value={editDueDate} onChange={e => setEditDueDate(e.target.value)} /></Col>}
            <Col>
              <select className="form-control" value={editStatus} onChange={e=>setEditStatus(e.target.value)}>
                <option value="0">Not Started</option>
                <option value="1">In Progress</option>
                <option value="2">Completed</option>
              </select>
            </Col>
            {role === "Lecturer" && <Col><input type="number" className="form-control" placeholder="Module Id" value={editModuleID} onChange={e => setEditModuleID(e.target.value)} /></Col>}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Close</Button>
          <Button variant="primary" onClick={handleUpdate}>Save</Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default TaskItemAppCRUD;*/



import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Row, Col, Container } from "react-bootstrap";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const statusMap = {
  0: "NotStarted",
  1: "InProgress",
  2: "Completed"
};

const statusMapReverse = {
  "NotStarted": 0,
  "InProgress": 1,
  "Completed": 2
};

const TaskItemAppCRUD = ({ role }) => {
  const [show, setShow] = useState(false);
  const [data, setData] = useState([]);

  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("NotStarted");
  const [moduleId, setModuleID] = useState("");

  const [editID, setEditID] = useState("");
  const [editTaskName, setEditTaskName] = useState("");
  const [editDueDate, setEditDueDate] = useState("");
  const [editStatus, setEditStatus] = useState("NotStarted");
  const [editModuleID, setEditModuleID] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    getTaskItemData();
  }, []);

  const getTaskItemData = () => {
    axios.get('https://localhost:7096/api/TaskItem/GetAll', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setData(res.data))
    .catch(err => console.log(err));
  };

  const clear = () => {
    setTaskName(""); setDueDate(""); setStatus("NotStarted"); setModuleID("");
    setEditID(""); setEditTaskName(""); setEditDueDate(""); setEditStatus("NotStarted"); setEditModuleID("");
  };

  const handleSave = () => {
    if(role !== "Lecturer") return;

    axios.post('https://localhost:7096/api/TaskItem/Add', { 
      taskName, 
      dueDate, 
      status: statusMapReverse[status], 
      moduleId: parseInt(moduleId) 
    }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(() => { getTaskItemData(); clear(); toast.success("Task Added!"); })
    .catch(err => { console.log(err); toast.error("Error adding task"); });
  };

  const handleEdit = (item) => {
    setShow(true);
    setEditID(item.id);
    setEditTaskName(item.taskName);
    setEditDueDate(item.dueDate?.split("T")[0]);
    setEditStatus(statusMap[item.status] || "NotStarted");
    setEditModuleID(item.moduleId);
  };

  const handleUpdate = () => {
    const dataToUpdate = role === "Student"
      ? { status: statusMapReverse[editStatus] } 
      : { 
          taskName: editTaskName, 
          dueDate: editDueDate, 
          status: statusMapReverse[editStatus], 
          moduleId: parseInt(editModuleID)
        };

    axios.put(`https://localhost:7096/api/TaskItem/Update/${editID}`, dataToUpdate, { 
      headers: { Authorization: `Bearer ${token}` } 
    })
    .then(() => { getTaskItemData(); clear(); toast.success("Task Updated!"); setShow(false); })
    .catch(err => { console.log(err); toast.error("Error updating task"); });
  };

  const handleDelete = (id) => {
    if(role !== "Lecturer") return;
    if(!window.confirm("Are you sure?")) return;

    axios.delete(`https://localhost:7096/api/TaskItem/Delete/${id}`, { 
      headers: { Authorization: `Bearer ${token}` } 
    })
    .then(() => { getTaskItemData(); toast.success("Task Deleted!"); })
    .catch(err => { console.log(err); toast.error("Error deleting task"); });
  };

  return (
    <Fragment>
      <ToastContainer />

      {role === "Lecturer" &&
        <Container>
          <Row className="mt-3 mb-2">
            <Col><input type="text" placeholder="Task Name" className="form-control" value={taskName} onChange={e => setTaskName(e.target.value)} /></Col>
            <Col><input type="date" className="form-control" value={dueDate} onChange={e => setDueDate(e.target.value)} /></Col>
            <Col>
              <select className="form-control" value={status} onChange={e => setStatus(e.target.value)}>
                <option>NotStarted</option>
                <option>InProgress</option>
                <option>Completed</option>
              </select>
            </Col>
            <Col><input type="number" placeholder="Module Id" className="form-control" value={moduleId} onChange={e => setModuleID(e.target.value)} /></Col>
            <Col><Button onClick={handleSave}>Add Task</Button></Col>
          </Row>
        </Container>
      }

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Task Name</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Module Id</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={item.id}>
              <td>{idx + 1}</td>
              <td>{item.taskName}</td>
              <td>{item.dueDate?.split("T")[0]}</td>
              <td>{statusMap[item.status]}</td>
              <td>{item.moduleId}</td>
              <td>
                <Button size="sm" onClick={() => handleEdit(item)}>Edit</Button>{' '}
                {role === "Lecturer" && <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)}>Delete</Button>}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{role === "Student" ? "Update Task Status" : "Edit Task"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            {role === "Lecturer" && <Col><input type="text" className="form-control" placeholder="Task Name" value={editTaskName} onChange={e => setEditTaskName(e.target.value)} /></Col>}
            {role === "Lecturer" && <Col><input type="date" className="form-control" value={editDueDate} onChange={e => setEditDueDate(e.target.value)} /></Col>}
            <Col>
              <select className="form-control" value={editStatus} onChange={e => setEditStatus(e.target.value)}>
                <option>NotStarted</option>
                <option>InProgress</option>
                <option>Completed</option>
              </select>
            </Col>
            {role === "Lecturer" && <Col><input type="number" className="form-control" placeholder="Module Id" value={editModuleID} onChange={e => setEditModuleID(e.target.value)} /></Col>}
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Close</Button>
          <Button variant="primary" onClick={handleUpdate}>Save</Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default TaskItemAppCRUD;


