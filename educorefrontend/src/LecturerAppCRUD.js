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


const LecturerAppCRUD = () =>
{
  const [show, setShow] = useState(false);
  const [loading,setLoading] = useState(false);
  

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const[staffNumber,setStaffNumber] = useState('')
  const[name,setName] = useState('')
  const[surname,setSurname] = useState('')
  


  const[EditID,setEditID] = useState('') 
  const[EditStaffNumber,setEditStaffNumber] = useState('')
  const[EditName,setEditName] = useState('')
  const[EditSurname,setEditSurname] = useState('')
  



  
    
    const[data,setData] =useState([]);
  

    useEffect(() =>
    {
        getLecturerData();  
    },[]
    );
    
    const getLecturerData = () =>
    {
      
      setLoading(true);
      const token = localStorage.getItem("token");
      axios.get('https://localhost:7096/api/Lecturer/GetAll',{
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
         const url = 'https://localhost:7096/api/Lecturer/AddLecturer'
         const data = {
          
                "staffNumber":staffNumber,
                "name":name,
                 "surname":surname,
                   

         }
         axios.post(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getLecturerData();
          clear();
          toast.success('Lecturer successfully Added!');
         })
         .catch((error)=> {
        console.log(error);
         toast.error("Error adding Lecturer");
         })
       }
    const clear = ()=>{
      setStaffNumber('');
      setName('');
      setSurname('');
      setEditID('');
      setEditStaffNumber('');
      setEditName('');
      setEditSurname('');
      
    }

    const handleEdit = (id) =>
      { 
        const token = localStorage.getItem("token");
        handleShow();
        axios.get('https://localhost:7096/api/Lecturer/GetLecturer/' + id, {
          headers:{Authorization:`Bearer ${token}`},
        })
        .then((result)=>
        {
          setEditStaffNumber(result.data.staffNumber);
          setEditName(result.data.name);
          setEditSurname(result.data.surname);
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
         const url = 'https://localhost:7096/api/Lecturer/UpdateLecturer/' + EditID;
         const data = {
                    "id":EditID,
                    "staffNumber": EditStaffNumber,
                    "name": EditName,
                    "surname": EditSurname,
                    

         }
         axios.put(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getLecturerData();
          clear();
          toast.success('Lecturer Successfully Updated!');
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error updating Lecturer");
          
         })
      }

    const handleDelete = (id) =>
      {  
        if(window.confirm("Are you sure to want to delete this Lecturer?") ==true)
          {
            const token = localStorage.getItem("token");
         axios.delete('https://localhost:7096/api/Lecturer/DeleteLecturer/' +id, {
          headers: {Authorization:`Bearer ${token}`},
         })
         .then((result)=>{
          if(result.status===200 || result.status ===204){
            toast.success('Lecturer Successfully Deleted!');
            getLecturerData();
          }
          else{
            toast.warn('Unexpected response from server');
            getLecturerData();
          }
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error deleting lecturer");
         });
        }
      };

    
    return (
        <Fragment>
          <ToastContainer/>
          <br></br>
          <Container>
      <Row>
        <Col>
        <input type="text" className="form-control" placeholder=" Enter Staff Number"
        value={staffNumber} onChange={(e)=> setStaffNumber(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Name"
        value={name} onChange={(e)=> setName(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Surname"
        value={surname} onChange={(e)=> setSurname(e.target.value)}/>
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
         
          <th>staff Number</th>
          <th>Name</th>
          <th>Surname</th>
          <th>Actions</th>
        </tr>
      </thead>
         
      <tbody>
        

         {data && data.length > 0 ? (
         data.map((item, index) => {
          return (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.staffNumber}</td>
          <td>{item.name}</td>
          <td>{item.surname}</td>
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
          <Modal.Title>Edit Lecturer details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
        
         <Col>
        <input type="text" className="form-control" placeholder=" Enter Staff Number"
        value={EditStaffNumber} onChange={(e)=> setEditStaffNumber(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Name"
        value={EditName} onChange={(e)=> setEditName(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Surname"
        value={EditSurname} onChange={(e)=> setEditSurname(e.target.value)}/>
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
export default LecturerAppCRUD;