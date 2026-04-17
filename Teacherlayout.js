import React, { useState } from "react";
import {Container, Row,Col,Nav,Navbar,Card,Button,Table,Badge,Offcanvas,Modal} from "react-bootstrap";
import "./Teacherlayout.css";
import { FaChalkboardTeacher, FaClock, FaUserGraduate, FaDollarSign,FaTachometerAlt, FaPlayCircle, FaMoneyCheckAlt, 
  FaCalendarCheck, FaUserCircle, FaSignOutAlt  } from 'react-icons/fa';

import { Outlet, useNavigate } from "react-router-dom";

export default function Teacherlayout() {
  const [showSidebar, setShowSidebar] = useState(false);
const[showLogout, setShowLogout]= useState(false);
  const handleClose = () => setShowSidebar(false);
  const handleShow = () => setShowSidebar(true);

const navigate = useNavigate();
 
const handleLogoutConfirm =()=>{
   setShowLogout(false);
   navigate("/");
}
  const logoutClick = () => setShowLogout(true);
  return (
    <>
      {/* 🔝 Top Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" className="px-3">
        <Navbar.Brand>Dial Tutor Teacher

        </Navbar.Brand>
        <Navbar.Toggle onClick={handleShow} />
        <Navbar.Collapse>
    <div className="ms-auto text-white">
      Welcome Teacher
    </div>
  </Navbar.Collapse>
      </Navbar>

      {/* 📱 Mobile Sidebar */}
      <Offcanvas show={showSidebar} onHide={handleClose}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Dial Tutor Teacher</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link onClick={()=>navigate('/teacherdashboard')}>
              <FaTachometerAlt className="me-2 mb-1" />Dashboard</Nav.Link>
            <Nav.Link onClick={()=>navigate('/managestudent')}>
               <FaUserGraduate className="me-2 mb-1" />Manage Students</Nav.Link>
            <Nav.Link onClick={()=>navigate('/managedemo')}>
              <FaPlayCircle className="me-2 mb-1" />Manage Demo</Nav.Link>
           <Nav.Link onClick={()=>navigate('/managepayment')}>
              <FaMoneyCheckAlt className="me-2  mb-1" />Manage Payments</Nav.Link>
            <Nav.Link onClick={()=>navigate('/manageattendance')}>
              <FaCalendarCheck className="me-2 mb-1" />Manage Attendance</Nav.Link>
            <Nav.Link onClick={()=>navigate('/teacherprofile')}>
              <FaUserCircle className="me-2 mb-1" />My Profile</Nav.Link>
            <Nav.Link onClick={logoutClick}>
              <FaSignOutAlt className="me-2 mb-1" />Logout</Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      <Container fluid>
        <Row>
          {/* 💻 Desktop Sidebar */}
          <Col md={2} className="d-none d-md-block sidebar p-3">
            <Nav className="flex-column">
              <Nav.Link  onClick={()=>navigate('/teacherdashboard')}>  <FaTachometerAlt className="me-2 mb-1" />Dashboard</Nav.Link>
              <Nav.Link onClick={()=>navigate('/managestudent')}> <FaUserGraduate className="me-2 mb-1" />Manage Students</Nav.Link>
              <Nav.Link onClick={()=>navigate('/managedemo')}> <FaPlayCircle className="me-2  mb-1" />Manage Demo</Nav.Link>
             <Nav.Link onClick={()=>navigate('/managepayment')}> <FaMoneyCheckAlt className="me-2 mb-1" />Manage Payments</Nav.Link>
              <Nav.Link onClick={()=>navigate('/manageattendance')}> <FaCalendarCheck className="me-2 mb-1" /> Manage Attendance</Nav.Link>  
              <Nav.Link  onClick={()=>navigate('/teacherprofile')}> <FaUserCircle className="me-2 mb-1" />My Profile</Nav.Link>
              <Nav.Link onClick={logoutClick}>  <FaSignOutAlt className="me-2 mb-1" />Logout</Nav.Link>
            </Nav>
          </Col>

          {/* 📊 Main Content */}
          <Col md={10} className="p-4 content">
          <Outlet/>

            
          </Col>
        </Row>
      </Container>
        <Modal show={showLogout} onHide={() => setShowLogout(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Logout</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to exit?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLogout(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleLogoutConfirm}>
            Logout
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

