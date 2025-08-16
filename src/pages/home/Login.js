import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Alert } from 'react-bootstrap';
import {useNavigate } from 'react-router-dom';
import { useLoginStatus } from '../../components/context/IsLoggedInContext';


const Login = () => {

  const {login}=useLoginStatus();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');


  const handleCreateAccount=()=>{
    console.log("creating account...")
    navigate('/register')
  }




  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  const navigate=useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();

    const payload={
      email: formData.email,
      password: formData.password
    };
    fetch('http://localhost:5001/login',{
      method:'POST',
      headers:{
        'content-Type':'application/json'
      },
      body:JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(data => {
      if (data.message === 'Login successful') {
        console.log('Login Success:', data);
        setMessage("Login successful!")
        login();
        // create context when loggedin here

        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else {
        console.error('Login Failed:', data);
        setMessage("User Not Registered or incorrect password")
      }
    })
    .catch(error => {
      console.error('Error during login:', error);
    });


    


    const { email, password } = formData;
    
    // Example validation
    if (!email || !password) {
      setMessage("All fields are required!");
      return;
    }

    // Send data to backend or handle login logic here
    console.log(formData);
    setMessage("Login successful!");
  };

  return (

    <Container className="mt-5">
      <Row className="justify-content-md-center" >
        <Col md={5}>
          <h3 className="text-center mb-4">Login</h3>
          {message && <Alert variant="info">{message}</Alert>}
          <Form onSubmit={handleSubmit} >
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <div style={{display:'flex',flexWrap:'wrap',justifyContent:'space-between'}}>
            <Button variant="primary" type="submit" className="w-20">
              Login
            </Button>
            <Button variant="outline-secondary" type="submit" className="w-20" onClick={handleCreateAccount}>
              Create Account
            </Button>
            
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default Login;
