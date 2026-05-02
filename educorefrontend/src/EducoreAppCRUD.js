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



const EducoreAppCRUD = () =>
{
  const [show, setShow] = useState(false);
  const [loading,setLoading] = useState(false);
  
  

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  

  const[studentNumber,setStudentNumber] = useState('')
  const[name,setName] = useState('')
  const[surname,setSurname] = useState('')
  const[email,setEmail]= useState('')
  const[gender,setGender]=useState('')
  const[dateOfBirth,setDateOfBirth]=useState('')
  const[phoneNumber,setPhoneNumber]=useState('')
  const[homeAddress,setHomeAddress]=useState('')


  const[EditID,setEditID] = useState('') 
  const[EditStudentNumber,setEditStudentNumber] = useState('')
  const[EditName,setEditName] = useState('')
  const[EditSurname,setEditSurname] = useState('')
  const[EditEmail,setEditEmail]= useState('')
  const[EditGender,setEditGender]=useState('')
  const[EditDateOfBirth,setEditDateOfBirth]=useState('')
  const[EditPhoneNumber,setEditPhoneNumber]=useState('')
  const[EditHomeAddress,setEditHomeAddress]=useState('')


  
    
    const[data,setData] =useState([]);
    
    
    useEffect(() =>
    {
        getStudentData();  
    },[]
    );
    
    const getStudentData = () =>
    {
      
      setLoading(true);
      const token = localStorage.getItem("token");
      axios.get('https://localhost:7096/api/Students/GetAll',{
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
         const url = 'https://localhost:7096/api/Students/AddStudents'
         const data = {
          
                "studentNumber":studentNumber,
                "name":name,
                 "surname":surname,
                   "email":email,
                    "gender":gender,
                    "dateOfBirth":dateOfBirth,
                    "phoneNumber":phoneNumber,
                    "homeAddress":homeAddress,

         }
         axios.post(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getStudentData();
          clear();
          toast.success('Student successfully Added!');
         })
         .catch((error)=> {
        console.log(error);
         toast.error("Error adding student");
         })
    }
    const clear = ()=>{
      setStudentNumber('');
      setName('');
      setSurname('');
      setEmail('');
      setGender('');
      setDateOfBirth('');
      setPhoneNumber('');
      setHomeAddress('');
      setEditID('');
      setEditStudentNumber('');
      setEditName('');
      setEditSurname('');
      setEditEmail('');
      setEditGender('');
      setEditDateOfBirth('');
      setEditPhoneNumber('');
      setEditHomeAddress('');
    }

    const handleEdit = (id) =>
      { 
        const token = localStorage.getItem("token");
        handleShow();
        axios.get('https://localhost:7096/api/Students/GetStudents/' + id, {
          headers:{Authorization:`Bearer ${token}`},
        })
        .then((result)=>
        {
          setEditStudentNumber(result.data.studentNumber);
          setEditName(result.data.name);
          setEditSurname(result.data.surname);
          setEditEmail(result.data.email);
          setEditGender(result.data.gender);
          setEditDateOfBirth(result.data.dateOfBirth);
          setEditPhoneNumber(result.data.phoneNumber);
          setEditHomeAddress(result.data.homeAddress);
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
         const url = 'https://localhost:7096/api/Students/UpdateStudents/' + EditID;
         const data = {
                    "id":EditID,
                    "studentNumber": EditStudentNumber,
                    "name": EditName,
                    "surname": EditSurname,
                    "email": EditEmail,
                    "gender":EditGender,
                    "dateOfBirth":EditDateOfBirth,
                    "phoneNumber":EditPhoneNumber,
                    "homeAddress":EditHomeAddress,

         }
         axios.put(url, data,{headers:{Authorization:`Bearer ${token}`}})
         .then((result) =>{
          getStudentData();
          clear();
          toast.success('Student Successfully Updated!');
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error updating student");
          
         })
      }

    const handleDelete = (id) =>
      {  
        if(window.confirm("Are you sure to want to delete this Student?") ==true)
          {
            const token = localStorage.getItem("token");
         axios.delete('https://localhost:7096/api/Students/DeleteStudents/' +id, {
          headers: {Authorization:`Bearer ${token}`},
         })
         .then((result)=>{
          if(result.status===200 || result.status ===204){
            toast.success('Student Successfully Deleted!');
            getStudentData();
          }
          else{
            toast.warn('Unexpected resonse from server');
            getStudentData();
          }
         })
         .catch((error)=>{
          console.log(error);
          toast.error("Error deleting student");
         });
        }
      };
      



    return (

      
        <Fragment>
          <ToastContainer/>
          <br>
         
          </br>
          <Container>
      <Row>
        <Col>
        <input type="text" className="form-control" placeholder=" Enter Student Number"
        value={studentNumber} onChange={(e)=> setStudentNumber(e.target.value)}/>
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
        <input type="text" className="form-control" placeholder="Enter Email"
        value={email} onChange={(e)=> setEmail(e.target.value)  }/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Gender"
        value={gender} onChange={(e)=> setGender(e.target.value) }/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Date of Bith"
        value={dateOfBirth} onChange={(e)=> setDateOfBirth(e.target.value) } />
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Phone Number"
        value={phoneNumber} onChange={(e)=> setPhoneNumber(e.target.value)} />
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Home Address"
        value={homeAddress} onChange={(e) => setHomeAddress(e.target.value)} />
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
         
          <th>student Number</th>
          <th>Name</th>
          <th>Surname</th>
          <th>Email</th>
          <th>Gender</th>
          <th>Date Of Birth</th>
          <th>Phone Number</th>
          <th>Home Addresss</th>
          <th>Actions</th>
        </tr>
      </thead>
         
      <tbody>
      {data && data.length > 0 ? (
         data.map((item, index) => {
      
          return (
          <tr key={index}>
          <td>{index + 1}</td>
          <td>{item.studentNumber}</td>
          <td>{item.name}</td>
          <td>{item.surname}</td>
          <td>{item.email}</td>
          <td>{item.gender}</td>
          <td>{item.dateOfBirth}</td>
          <td>{item.phoneNumber}</td>
          <td>{item.homeAddress}</td>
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
          <Modal.Title>Edit student details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
        
         <Col>
        <input type="text" className="form-control" placeholder=" Enter Student Number"
        value={EditStudentNumber} onChange={(e)=> setEditStudentNumber(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Name"
        value={EditName} onChange={(e)=> setEditName(e.target.value)}/>
        
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Surname"
        value={EditSurname} onChange={(e)=> setEditSurname(e.target.value)}/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Email"
        value={EditEmail} onChange={(e)=> setEditEmail(e.target.value)  }/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Gender"
        value={EditGender} onChange={(e)=>setEditGender(e.target.value) }/>
        </Col>
        <Col>
        <input type="date" className="form-control" placeholder="Enter Date Of Birth"
        value={EditDateOfBirth} onChange={(e)=>setEditDateOfBirth(e.target.value) } />
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Phone Number"
        value={EditPhoneNumber} onChange={(e)=>setEditPhoneNumber(e.target.value) }/>
        </Col>
        <Col>
        <input type="text" className="form-control" placeholder="Enter Home Adress"
        value={EditHomeAddress} onChange={(e)=>setEditHomeAddress(e.target.value) }/>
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
export default EducoreAppCRUD;


  
  