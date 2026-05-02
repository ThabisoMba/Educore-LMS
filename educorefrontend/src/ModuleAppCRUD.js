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


const ModuleAppCRUD = () =>
{
  const [show, setShow] = useState(false);
  const [loading,setLoading] = useState(false);
  

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  
  const[title,setTitle] = useState('')
  const[courseId,setCourseID]= useState('')
  const[courseName,setCourseName] = useState('')
  


  const[EditID,setEditID]=useState('')
  const[EditTitle,setEditTitle] = useState('')
  const[EditCourseID,setEditCourseID]=useState('')
  const[EditCourseName,setEditCourseName] = useState('')
  
  



  
    
    const[data,setData] =useState([]);
    useEffect(() =>
    {
        getModuleData();  
    },[]
    );
    
    const getModuleData = () =>
    {
      
      setLoading(true);
      const token = localStorage.getItem("token");
      axios.get('https://localhost:7096/api/Module/GetAll',{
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
         const url = 'https://localhost:7096/api/Module/AddModule'
         const data = {
          
                
                "title":title,
                 "courseId":courseId,
                 "courseName":courseName,
                   

         }
         axios.post(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getModuleData();
          clear();
          toast.success('Module successfully Added!');
         })
         .catch((error)=> {
        console.log(error);
         toast.error("Error adding Module");
         })
    }
    const clear = ()=>{
      setTitle('');
      setCourseID('');
      setCourseName('');
      setEditID('');
      setEditTitle('');
      setEditCourseID('');
      setEditCourseName('');
      
    }

    const handleEdit = (id) =>
      { 
        const token = localStorage.getItem("token");
        handleShow();
        axios.get('https://localhost:7096/api/Module/GetModule/' + id, {
          headers:{Authorization:`Bearer ${token}`},
        })
        .then((result)=>
        {
          
          setEditTitle(result.data.title);
          setEditCourseID(result.data.courseId)
          setEditCourseName(result.data.courseName)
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
         const url = 'https://localhost:7096/api/Module/Update/' + EditID;
         const data = {
                    "id":EditID,
                    "title": EditTitle,
                    "courseId":EditCourseID,
                    "courseName":EditCourseName,
                
                    

         }
         axios.put(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getModuleData();
          clear();
          toast.success('Module Successfully Updated!');
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error updating Module");
          
         })
      }

    const handleDelete = (id) =>
      {  
        if(window.confirm("Are you sure to want to delete this Module?") ==true)
          {
            const token = localStorage.getItem("token");
         axios.delete('https://localhost:7096/api/Module/Delete/', {
          headers: {Authorization:`Bearer ${token}`},
         })
         .then((result)=>{
          if(result.status===200 || result.status ===204){
            toast.success('Module Successfully Deleted!');
            getModuleData();
          }
          else{
            toast.warn('Unexpected resonse from server');
            getModuleData();
          }
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error deleting Module");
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
        <input type="text" className="form-control" placeholder="Enter Module"
        value={title} onChange={(e)=> setTitle(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Course Id"
        value={courseId} onChange={(e)=> setCourseID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Course Name"
        value={courseName} onChange={(e)=> setCourseName(e.target.value)} />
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
         
          
          <th>Module</th>
          <th>Course Id</th>
          <th>Course Name</th>
          <th>Actions</th>
        </tr>
      </thead>
         
      <tbody>
        {data && data.length > 0 ? (
         data.map((item, index) => {
          return (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.title}</td>
          <td>{item.courseId}</td>
          <td>{item.courseName}</td>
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
          <Modal.Title>Edit Module details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
        
         
        <Col>
        <input type="text" className="form-control" placeholder="Enter Module"
        value={EditTitle} onChange={(e)=> setEditTitle(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Course ID"
        value={EditCourseID} onChange={(e)=> setEditCourseID(e.target.value)}/>
        </Col>
        <Col>
        <input type="type" classNmae="form-control" placeholder="Enter Course Name"
        value={EditCourseName} onChange={(e)=> setEditCourseName(e.target.value)}/>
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
export default ModuleAppCRUD;