import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form, Modal } from "react-bootstrap";

export default function Teacherprofile() {
  const [showEdit, setShowEdit] = useState(false);

  return (
    <Container className="mt-4">
      <h3 className="mb-4">My Profile</h3>

      <Row>
        {/* Profile Card */}
        <Col md={4}>
          <Card className="text-center">
            <Card.Img
              variant="top"
              src="https://via.placeholder.com/150"
              className="rounded-circle mt-3"
              style={{ width: "120px", height: "120px", objectFit: "cover", margin: "0 auto" }}
            />
            <Card.Body>
              <Card.Title>Ravi Kumar</Card.Title>
              <Card.Text>
                Role: Teacher<br />
                Email: ravi.kumar@example.com<br />
                Phone: 9876543210
              </Card.Text>
              <Button variant="primary" onClick={() => setShowEdit(true)}>
                Edit Profile
              </Button>
            </Card.Body>
          </Card>
        </Col>

        {/* Profile Details */}
        <Col md={8}>
          <Card>
            <Card.Header>Profile Details</Card.Header>
            <Card.Body>
              <Row className="mb-2">
                <Col md={4}><strong>Full Name:</strong></Col>
                <Col>Ravi Kumar</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}><strong>Email:</strong></Col>
                <Col>ravi.kumar@example.com</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}><strong>Phone:</strong></Col>
                <Col>9876543210</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}><strong>Role:</strong></Col>
                <Col>Teacher</Col>
              </Row>
              <Row className="mb-2">
                <Col md={4}><strong>Address:</strong></Col>
                <Col>123, MG Road, Chennai</Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Edit Profile Modal */}
      <Modal show={showEdit} onHide={() => setShowEdit(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" defaultValue="Ravi Kumar" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" defaultValue="ravi.kumar@example.com" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Phone</Form.Label>
              <Form.Control type="text" defaultValue="9876543210" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Address</Form.Label>
              <Form.Control type="text" defaultValue="123, MG Road, Chennai" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEdit(false)}>Cancel</Button>
          <Button variant="primary">Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}