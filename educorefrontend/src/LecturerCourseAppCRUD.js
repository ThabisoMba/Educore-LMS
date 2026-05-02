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


const LecturerCourseAppCRUD= () =>
{
  const [show, setShow] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [loading,setLoading] = useState(false);
  

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  
  const[lectureId,setLecturerID] = useState('')
  const[courseId,setCourseID]= useState('')
  const[lecturerName,setLecturerName]=useState('')
  const[lectureSurname,setLectureSurname]=useState('')
  const[courseName,setCourseName] = useState('')
  


  const[EditID,setEditID] = useState('')
  const[EditLectureID,setEditLecturerID] = useState('')
  const[EditCourseID,setEditCourseID]=useState('')
  const[EditLecturerName,setEditLecturerName]= useState('')
  const[EditLecturerSurname,setEditLecturerSurname]= useState('')
  const[EditCourseName,setEditCourseName]= useState('')
  



  
    
    const[data,setData] =useState([]);
    useEffect(() =>
    {
        getLecturerCourseData();  
    },[]
    );
    
    const getLecturerCourseData = () =>
    {
      
      setLoading(true);
      const token = localStorage.getItem("token");
      axios.get('https://localhost:7096/api/LecturerCourse/GetAll',{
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
         const url = 'https://localhost:7096/api/LecturerCourse/Add'
         const data = {
          
                
                "lecturerId":lectureId,
                 "courseId":courseId,
                 "lecturerName":lecturerName,
                 "lecturerSurname":lectureSurname,
                 "courseName":courseName,
                   

         }
         axios.post(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getLecturerCourseData();
          clear();
          toast.success('Lecturer assigned successfully');
         })
         .catch((error)=> {
        console.log(error);
         toast.error("Error assigning student to Course");
         })
    }
    const clear = ()=>{
      setLecturerID('');
      setCourseID('');
      setLecturerName('')
      setLectureSurname('');
      setCourseName('');
      setEditID('');
      setEditLecturerID('');
      setEditCourseID('');
      setEditLecturerName('');
      setEditLecturerSurname('');
      setEditCourseName('');
      
    }

    const handleEdit = (id) =>
      { 
        const token = localStorage.getItem("token");
        handleShow();
        axios.get('https://localhost:7096/api/LecturerCourse/GetByLecturer/' + id, {
          headers:{Authorization:`Bearer ${token}`},
        })
        .then((result)=>
        {
          
          setEditLecturerID(result.data.lectureId);
          setEditCourseID(result.data.courseId)
          setEditLecturerName(result.data.lecturerName)
          setEditLecturerSurname(result.data.lectureSurname)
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
                const url = 'https://localhost:7096/api/LecturerCourse/Update/' + EditID;
                const data = {
                           "id":EditID,
                           "lecturerId":EditLectureID,
                           "courseId":EditCourseID,
                           "lecturerName":EditLecturerName,
                           "lecturerSurname":EditLecturerSurname,
                           "courseName":EditCourseName,
                       
                           
       
                }
                axios.put(url, data,{headers:{Authorization:`Bearer ${token}`}})
                .then((result) =>{
                 getLecturerCourseData();
                 clear();
                 toast.success('Assignment successfully updated');
                })
                .catch((error)=>{
                 console.log(error);
                 toast.error("Error updating lecturer from course ");
                 
                })
             }
       
          const handleDelete = (id) =>
          {  
         if(window.confirm("Are you sure to want to remove this Lecturer from the Course?") ===true)
          {
            const token = localStorage.getItem("token")
         axios.delete('https://localhost:7096/api/LecturerCourse/Delete/' + id, {
          headers: {Authorization:`Bearer ${token}`},
         })
         .then((result)=>{
          if(result.status===200 || result.status ===204){
            toast.success('Lecturer removed from course.');
            getLecturerCourseData();
          }
          else{
            toast.warn('Unexpected response from server');
            getLecturerCourseData();
          }
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error removing lecturer from course");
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
        <input type="text" className="form-control" placeholder="Enter lecture Id"
        value={lectureId} onChange={(e)=> setLecturerID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Course Id"
        value={courseId} onChange={(e)=> setCourseID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecturer Name"
        value={lecturerName} onChange={(e)=> setLecturerName(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder= "Enter lecturer Surname"
        value={lectureSurname} onChange={(e)=> setLectureSurname(e.target.value)}/> 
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
         
          
          <th>Lecturer Id</th>
          <th>Course id</th>
          <th>Lecturer Name</th>
          <th>Lecturer Surname</th>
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
          <td>{item.lectureId}</td>
          <td>{item.courseId}</td>
          <td>{item.lecturerName}</td>
          <td>{item.lectureSurname}</td>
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
          <Modal.Title>Edit Lecturer from course details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
        
         
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecturer Id"
        value={EditLectureID} onChange={(e)=> setEditLecturerID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Course Id"
        value={EditCourseID} onChange={(e)=> setEditCourseID(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecturer Name"
        value={EditLecturerName} onChange={(e)=> setEditLecturerName(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Lecturer Surname"
        value={EditLecturerSurname} onChange={(e)=> setEditLecturerSurname(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Course Name"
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
export default LecturerCourseAppCRUD;

  
    
    