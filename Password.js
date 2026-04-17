import { Container, Row, Col,Form,Button } from "react-bootstrap";
import InputGroup from 'react-bootstrap/InputGroup';
import FormControl from 'react-bootstrap/FormControl';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from "react-router-dom";
import './Password.css';

import tutorImg from './image/Dial_Tutor.jpeg';

function Password() {
  const navigate =useNavigate();
  return (
    <Container fluid className="mainss-containerss">
      <Row className="loginss-cardss">

        {/* Left - Form */}
        <Col md={6} className="image-section">
          <img src={tutorImg} alt="Dialtutor" />
        </Col>

        {/* Right - Image */}
        
<Col md={6} className="formss-sectionss">
          <h4 className="mb-4">Forgot Password</h4>

          <InputGroup className="mb-3 ingrpss">
            <InputGroup.Text><FaEnvelope /></InputGroup.Text>
            <FormControl placeholder="Enter your email" type="email" className="bginss"/>
          </InputGroup>

          <InputGroup className="mb-3 ingrpss">
            <InputGroup.Text><FaLock /></InputGroup.Text>
            <FormControl type="password" placeholder="Enter New Password" className="bginss"/>
          </InputGroup>

     <InputGroup className="mb-3 ingrpss">
            <InputGroup.Text><FaLock /></InputGroup.Text>
            <FormControl type="password" placeholder="Re-enter Password" className="bginss"/>
          </InputGroup>
      
    <Button   className="mb-3 subtss" type="submit" onClick={() => navigate('/')}>submit</Button>

   
          
        </Col>
      </Row>
    </Container>
  );
}

export default Password;