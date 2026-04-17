import React, { useState } from "react";

import { Container, Table, Badge, Button, Modal, Form } from "react-bootstrap";


export default function Managedemo(){
    const [show, setShow] = useState(false);
    const[shedule,setshedule]=useState(false);
  return (
    <Container className="mt-4">
      <h3 className="mb-4">Manage Demo Requests</h3>

      {/* Table of Demo Requests */}
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Date</th>
            <th>Time</th>
            <th>Topic</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>1</td>
            <td>John</td>
            <td>2026-03-30</td>
            <td>10:00 AM</td>
            <td>Algebra Basics</td>
            <td>
              <Badge bg="warning">Pending</Badge>
            </td>
            <td>
              <Button size="sm" variant="info" className="me-2" onClick={()=>setShow(true)}>
                View
              </Button>
              <Button size="sm" variant="success" className="me-2" disabled>
                Approve
              </Button>
              <Button size="sm" variant="danger" className="me-2" disabled>
                Reject
              </Button>
              <Button size="sm" variant="warning" disabled>
                Reschedule
              </Button>
            </td>
          </tr>

          <tr>
            <td>2</td>
            <td>Priya</td>
            <td>2026-03-31</td>
            <td>2:00 PM</td>
            <td>Physics Fundamentals</td>
            <td>
              <Badge bg="success">Approved</Badge>
            </td>
            <td>
              <Button size="sm" variant="info" className="me-2" onClick={()=>setShow(true)}>
                View
              </Button>
              <Button size="sm" variant="success" className="me-2" disabled>
                Approve
              </Button>
              <Button size="sm" variant="danger" className="me-2" disabled>
                Reject
              </Button>
              <Button size="sm" variant="warning" onClick={()=>setshedule(true)} >
                Reschedule
              </Button>
            </td>
          </tr>
        </tbody>
      </Table>

      {/* View Modal (Static) */}
      <Modal show={show} onHide={()=>setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Demo Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Student:</strong> John</p>
          <p><strong>Date:</strong> 2026-03-30</p>
          <p><strong>Time:</strong> 10:00 AM</p>
          <p><strong>Topic:</strong> Algebra Basics</p>
          <p><strong>Status:</strong> Pending</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>Close</Button>
        </Modal.Footer>
      </Modal>

      {/* Reschedule Modal (Static) */}
      <Modal show={shedule} onHide={()=>setshedule(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Reschedule Demo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>New Date</Form.Label>
              <Form.Control type="date" />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>New Time</Form.Label>
              <Form.Control type="time" />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={()=>setshedule(false)}>Cancel</Button>
          <Button variant="primary">Save</Button>
        </Modal.Footer >
      </Modal>
    </Container>
  );
};
