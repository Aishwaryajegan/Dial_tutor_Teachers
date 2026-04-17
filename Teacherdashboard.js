import React, { useState } from "react";
import {Container, Row,Col,Nav,Navbar,Card,Button,Table,Badge,Offcanvas,} from "react-bootstrap";
import "./Teacherdashboard.css";
import { FaChalkboardTeacher, FaClock, FaUserGraduate, FaDollarSign,FaTachometerAlt, FaPlayCircle, FaMoneyCheckAlt, 
  FaCalendarCheck, FaUserCircle, FaSignOutAlt  } from 'react-icons/fa';


export default function Teacherdashboard() {


  return (
    <>
    

            <h3 className="mb-4">Teacher Dashboard</h3>

            <Row>
              <Col md={3}>
                <Card className="shadow mb-3">
                  <Card.Body className="custom-teacher">
                     <FaUserGraduate size={30} className="mb-2 text-white"/>
                    <Card.Title className="text-white">Total Students</Card.Title>
                    <h4 className="text-white">120</h4>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={3}>
                <Card className="shadow mb-3">
                  <Card.Body className="custom-pending">
                    <FaPlayCircle size={30} className="mb-2 text-white" />
                    <Card.Title className="text-white">Demo Requests</Card.Title>
                    <h4 className="text-white">15</h4>
                  </Card.Body>
                </Card>
              </Col>
  <Col md={3}>
                <Card className="shadow mb-3">
                  <Card.Body className="custom-student">
                    <FaChalkboardTeacher size={30} className="mb-2 text-white" />
                    <Card.Title className="text-white">My Classes</Card.Title>
                    <h4 className="text-white">5</h4>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={3}>
                <Card className="shadow mb-3">
                  <Card.Body className="custom-profit">
                    <FaDollarSign size={30} className="mb-2 text-white" />
                    <Card.Title className="text-white">Payments</Card.Title>
                    <h4 className="text-white">₹50,000</h4>
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Card className="shadow mt-4">
              <Card.Body>
                <Card.Title>Student Approvals</Card.Title>

                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>John</td>
                      <td>Math</td>
                      <td>
                        <Badge bg="warning">Pending</Badge>
                      </td>
                      <td>
                        <Button variant="success" size="sm">
                          Approve
                        </Button>{" "}
                        <Button variant="danger" size="sm">
                          Reject
                        </Button>
                      </td>
                    </tr>
                  </tbody>
                </Table>
              </Card.Body>
          </Card>
        </>
 )
 }
