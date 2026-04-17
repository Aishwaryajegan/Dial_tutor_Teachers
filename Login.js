import { Container, Row, Col,Form,Button } from "react-bootstrap";
import InputGroup from 'react-bootstrap/InputGroup';
import FormControl from 'react-bootstrap/FormControl';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { Link,useNavigate } from "react-router-dom";
import './Login.css';

import tutorImg from './image/Dial_Tutor.jpeg';

function Login() {
    
  const Navigate =useNavigate();
  return (
    <Container fluid className="main-container">
      <Row className="login-card">

      

      {/* Left - Form */}
        <Col md={6} className="image-section">
          <img src={tutorImg} alt="Dialtutor" />
        </Col>
   {/* Right - Image */} 
        <Col md={6} className="form-section">
          <h4 className="mb-4">Teacher Log Into Your Account</h4>

          <InputGroup className="mb-3 ingrp">
            <InputGroup.Text><FaEnvelope /></InputGroup.Text>
            <FormControl placeholder="Enter your email" type="email" className="bgin"/>
          </InputGroup>

          <InputGroup className="mb-3 ingrp">
            <InputGroup.Text><FaLock /></InputGroup.Text>
            <FormControl type="password" placeholder="Password" className="bgin"/>
          </InputGroup>

     
           
        <Form.Check  className="mb-3" type="checkbox" label="Save credentials" />
    <Button variant="primary"  className="mb-3 subt" type="submit" onClick={()=>Navigate('/teacherdashboard')}>Login</Button>

    <h6>Forgot password? <Link to="/password" className="custom-text">
    <strong>Reset</strong>
  </Link></h6>
           <h6>Don’t have an account?  <Link to="/register" className="custom-text">
    <strong>Signup</strong>
  </Link></h6>
        </Col>

      </Row>
    </Container>
  );
}

export default Login;