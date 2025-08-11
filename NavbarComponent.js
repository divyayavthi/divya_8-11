// components/NavbarComponent.js
import React from "react";
import { Navbar, Nav, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

function NavbarComponent() {
  return (
    <header>
      <Container>
            <Navbar expand="lg" className="navbar ">
        <Row className="w-100">
          <Col md={3}>
            <Navbar.Brand as={Link} to="/">
              <img
                src="/logo.png"
                height="40"
                className=" align-top  logo"
                alt="My Brand Logo"
              />
            </Navbar.Brand>
          </Col>
          <Col md={6}>
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/Home">
                  Home
                </Nav.Link>
                <Nav.Link as={Link} to="/About">
                  About
                </Nav.Link>
                <Nav.Link as={Link} to="/Service">
                  Service
                </Nav.Link>
                <Nav.Link as={Link} to="/Contact">
                  Contact
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Col>
          <Col md={3}>
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
            </Form>
          </Col>
        </Row>
        </Navbar>
      </Container>
      </header>
 
  );
}

export default NavbarComponent;
