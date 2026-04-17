import { Container, Row, Col,Form,Button } from "react-bootstrap";
import { FaUser } from 'react-icons/fa';
import InputGroup from 'react-bootstrap/InputGroup';
import FormControl from 'react-bootstrap/FormControl';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { Link } from "react-router-dom";
import './Register.css';

import tutorImg from './image/Dial_Tutor.jpeg';

function Register() {
  
  return (
    <Container fluid className="mains-containers">
      <Row className="logins-cards">

        {/* Left - Form */}
       <Col md={6} className="images-sections">
          <img src={tutorImg} alt="Dialtutor" />
        </Col>

        {/* Right - Image */}
        
 <Col md={6} className="forms-sections">
          <h4 className="mb-4 ">Teacher Sign up into your account</h4>

<InputGroup className="mb-3 ingrps">
  <InputGroup.Text> <FaUser /></InputGroup.Text>
  <FormControl
    placeholder="Enter your username" className="bgins" type="text" />
</InputGroup>

          <InputGroup className="mb-3 ingrps">
            <InputGroup.Text><FaEnvelope /></InputGroup.Text>
            <FormControl placeholder="Enter your email" type="email" className="bgins"/>
          </InputGroup>

          <InputGroup className="mb-3 ingrps">
            <InputGroup.Text><FaLock /></InputGroup.Text>
            <FormControl type="password" placeholder="Password" className="bgins"/>
          </InputGroup>

     
           
       
    <Button   className="mb-3 subts" type="submit">Sign Up</Button>

    <h6>Already have an account?  <Link to="/" className="custom-text">
    <strong>Login</strong>
  </Link></h6>
          
        </Col>
      </Row>
    </Container>
  );
}

export default Register;