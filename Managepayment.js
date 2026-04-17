import React, { useState } from "react";
import { Container, Table, Badge, Button, Modal, Form, Row, Col } from "react-bootstrap";

export default function Managepayment() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Container className="mt-4">
      <h3 className="mb-4">Manage Payments</h3>

      {/* Search & Filter */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control placeholder="Search student..." />
        </Col>
        <Col md={3}>
          <Form.Select>
            <option>All Status</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Failed</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Payments Table */}
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Class</th>
            <th>Amount</th>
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
            <td>₹5000</td>
            <td>2026-03-25</td>
            <td><Badge bg="success">Paid</Badge></td>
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
            <td>₹3000</td>
            <td>2026-03-28</td>
            <td><Badge bg="warning">Pending</Badge></td>
            <td>
              <Button size="sm" variant="info" onClick={() => setShowDetails(true)}>
                View
              </Button>
            </td>
          </tr>
        </tbody>
      </Table>

      {/* Payment Details Modal */}
      <Modal show={showDetails} onHide={() => setShowDetails(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Payment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Student:</strong> Ravi Kumar</p>
          <p><strong>Class:</strong> Math 101</p>
          <p><strong>Amount:</strong> ₹5000</p>
          <p><strong>Date:</strong> 2026-03-25</p>
          <p><strong>Payment Status:</strong> Paid</p>
          <p><strong>Payment Method:</strong> UPI / Card / Netbanking</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDetails(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}