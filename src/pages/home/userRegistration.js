
import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import { useNavigate} from 'react-router-dom'


const UserRegistration = () => {

  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const navigate=useNavigate();
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };


  const handleSubmit = (e) => {
    e.preventDefault();


    const payload = {
      username:formData.username,
      email: formData.email,
      password: formData.password

    };
    
    fetch('http://localhost:5001/registration', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(data => {
      if (data.message === "successful registration") {
        console.log('Registration Success:', data);
        setMessage("success registration")
        navigate('/login')
        // Do something like navigate or show success alert
      } else {
        setMessage("unsuccess Registeration")
        console.error('Registration Failed:', data);
      }
    })
    .catch(error => {
      console.error('Error during registration:', error);
    });


    setMessage("success registration")

    
  };



  return (
    <Container className="mt-5">
      <Row className="justify-content-md-center">
        <Col md={5}>
          <h3 className="text-center mb-4">Register</h3>
          {message && <Alert variant="info">{message}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="username">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter username"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
            </Form.Group>

            {/* <Form.Group className="mb-4" controlId="rePassword">
              <Form.Label>Re-enter Password</Form.Label>
              <Form.Control
                type="password"
                name="rePassword"
                value={formData.rePassword}
                onChange={handleChange}
                placeholder="Re-enter Password"
                required
              />
            </Form.Group> */}

            <Button variant="primary" type="submit" className="w-100">
              Register
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default UserRegistration;