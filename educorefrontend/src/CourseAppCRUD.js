import React,{useState, useEffect, Fragment} from "react";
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


const CourseAppCRUD = () =>
{
  const [show, setShow] = useState(false);
  const [loading,setLoading] = useState(false);
  

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  
  const[name,setName] = useState('')
  const[lecturerId,setLecturerID]= useState('')
  const[lecturerName,setLecturerName] = useState('')
  


  const[EditID,setEditID] = useState('')
  const[EditName,setEditName] = useState('')
  const[EditLecturerId,setEditLecturerID]=useState('')
  const[EditLecturerName,setEditLecturerName]= useState('')
  



  
    
    const[data,setData] =useState([]);
    useEffect(() =>
    {
        getCourseData();  
    },[]
    );
    
    const getCourseData = () =>
    {
      
      setLoading(true);
      const token = localStorage.getItem("token");
      axios.get('https://localhost:7096/api/Courses/GetAll',{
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
         const url = 'https://localhost:7096/api/Courses/AddCourse'
         const data = {
          
                
                "name":name,
                 "lecturerId":lecturerId,
                 "lecturerName":lecturerName,
                   

         }
         axios.post(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getCourseData();
          clear();
          toast.success('Course successfully Added!');
         })
         .catch((error)=> {
        console.log(error);
         toast.error("Error adding Course");
         })
    }
    const clear = ()=>{
      setName('');
      setLecturerID('');
      setLecturerName('');
      setEditID('');
      setEditName('');
      setEditLecturerID('');
      setEditLecturerName('');
      
    }

    const handleEdit = (id) =>
      { 
        const token = localStorage.getItem("token");
        handleShow();
        axios.get('https://localhost:7096/api/Courses/GetCourse/' + id, {
          headers:{Authorization:`Bearer ${token}`},
        })
        .then((result)=>
        {
          
          setEditName(result.data.name);
          setEditLecturerID(result.data.lecturerId)
          setEditLecturerName(result.data.lecturerName)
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
         const url = 'https://localhost:7096/api/Courses/UpdateCourse/' + EditID;
         const data = {
                    "id":EditID,
                    "name": EditName,
                    "lecturerId":EditLecturerId,
                    "lecturerName":EditLecturerName,
                    

         }
         axios.put(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getCourseData();
          clear();
          toast.success('Course Successfully Updated!');
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error updating Course");
          
         })
      }

    const handleDelete = (id) =>
      {  
        if(window.confirm("Are you sure to want to delete this Course?") ==true)
          {
            const token = localStorage.getItem("token");
         axios.delete('https://localhost:7096/api/Courses/Delete/' + id, {
          headers: {Authorization:`Bearer ${token}`},
         })
         .then((result)=>{
          if(result.status===200 || result.status ===204){
            toast.success('Course Successfully Deleted!');
            getCourseData();
          }
          else{
            toast.warn('Unexpected response from server');
            getCourseData();
          }
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error deleting Course");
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
        <input type="text" className="form-control" placeholder="Enter Name"
        value={name} onChange={(e)=> setName(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecturer id"
        value={lecturerId} onChange={(e)=> setLecturerID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecture Name"
        value={lecturerName} onChange={(e)=> setLecturerName(e.target.value)} />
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
         
          
          <th>Course Name</th>
          <th>Lecture id</th>
          <th>Lecture Name</th>
          <th>Actions</th>
        </tr>
      </thead>
         
      <tbody>
        {data && data.length > 0 ? (
         data.map((item, index) => {
          return (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.name}</td>
          <td>{item.lecturerId}</td>
          <td>{item.lecturerName}</td>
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
          <Modal.Title>Edit Course details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
        
         
        <Col>
        <input type="text" className="form-control" placeholder="Enter Name"
        value={EditName} onChange={(e)=> setEditName(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecture id"
        value={EditLecturerId} onChange={(e)=> setEditLecturerID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecturer Name"
        value={EditLecturerName} onChange={(e)=> setEditLecturerName(e.target.value)}/>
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
export default CourseAppCRUD;