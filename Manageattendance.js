import React, { useState } from "react";
import { Container, Table, Badge, Button, Modal, Form, Row, Col } from "react-bootstrap";

export default function Manageattendance() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Container className="mt-4">
      <h3 className="mb-4">Manage Attendance</h3>

      {/* Filter / Search */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control placeholder="Search student..." />
        </Col>
        <Col md={3}>
          <Form.Select>
            <option>All Classes</option>
            <option>Math 101</option>
            <option>Physics 201</option>
            <option>Chemistry 301</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select>
            <option>All Status</option>
            <option>Present</option>
            <option>Absent</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Attendance Table */}
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Class</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Ravi Kumar</td>
            <td>Math 101</td>
            <td>2026-03-29</td>
            <td><Badge bg="success">Present</Badge></td>
            <td>
              <Button size="sm" variant="info" onClick={() => setShowDetails(true)}>
                View
              </Button>
            </td>
          </tr>
          <tr>
            <td>2</td>
            <td>Priya Sharma</td>
            <td>Physics 201</td>
            <td>2026-03-29</td>
            <td><Badge bg="danger">Absent</Badge></td>
            <td>
              <Button size="sm" variant="info" onClick={() => setShowDetails(true)}>
                View
              </Button>
            </td>
          </tr>
        </tbody>
      </Table>

      {/* Attendance Details Modal */}
      <Modal show={showDetails} onHide={() => setShowDetails(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Attendance Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Student:</strong> Ravi Kumar</p>
          <p><strong>Class:</strong> Math 101</p>
          <p><strong>Date:</strong> 2026-03-29</p>
          <p><strong>Status:</strong> Present</p>
          <p><strong>Remarks:</strong> On time, participated in class</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetails(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}