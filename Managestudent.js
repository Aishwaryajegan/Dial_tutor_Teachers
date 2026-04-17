import React, { useState } from "react";
import { Table, Button, Form, Row, Col, Modal, Badge } from "react-bootstrap";

export default function Managestudent() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Manage Students</h3>
        <Button variant="primary" onClick={handleShow}>
          + Add Student
        </Button>
      </div>

      {/* Search & Filters */}
      <Row className="mb-3">
        <Col md={4}>
          <Form.Control placeholder="Search student..." />
        </Col>
        <Col md={3}>
          <Form.Select>
            <option>All Classes</option>
            <option>1st</option>
            <option>2nd</option>
            <option>3rd</option>
            <option>4th</option>
          </Form.Select>
        </Col>
        <Col md={3}>
          <Form.Select>
            <option>Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Table */}
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>Photo</th>
            <th>Name</th>
            <th>Class</th>
            <th>Demo Sessions</th>
            <th>Fees Paid</th>
            <th>Contact</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <img
                src="https://via.placeholder.com/40"
                alt="student"
                className="rounded-circle"
              />
            </td>
            <td>Ravi Kumar</td>
            <td>3rd</td>
            <td>2</td>
            <td>₹5000</td>
            <td>9876543210</td>
            <td>
              <Badge bg="success">Active</Badge>
            </td>
            <td>
              <Button size="sm" variant="warning" className="me-2">
                Edit
              </Button>
              <Button size="sm" variant="danger">
                Delete
              </Button>
            </td>
          </tr>
          <tr>
            <td>
              <img
                src="https://via.placeholder.com/40"
                alt="student"
                className="rounded-circle"
              />
            </td>
            <td>Priya Sharma</td>
            <td>2nd</td>
            <td>1</td>
            <td>₹3000</td>
            <td>9123456780</td>
            <td>
              <Badge bg="secondary">Inactive</Badge>
            </td>
            <td>
              <Button size="sm" variant="warning" className="me-2">
                Edit
              </Button>
              <Button size="sm" variant="danger">
                Delete
              </Button>
            </td>
          </tr>
        </tbody>
      </Table>

      {/* Pagination */}
      <div className="d-flex justify-content-center">
        <Button variant="light" className="me-2">
          1
        </Button>
        <Button variant="light">2</Button>
      </div>

      {/* Modal */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Control placeholder="Name" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control placeholder="Class/Grade" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control placeholder="Demo Sessions Attended" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control placeholder="Fees Paid" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control placeholder="Phone" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Control type="email" placeholder="Email" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Select>
                <option>Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary">Save</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}