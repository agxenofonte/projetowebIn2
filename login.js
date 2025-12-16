import React, { useState } from 'react';
import { Button, Form, Container } from 'react-bootstrap';
import { FaSignInAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username && password) {
      navigate('/home');
    } else {
      alert('Por favor, preencha todos os campos!');
    }
  };

  return (
    <Container className="login-body">
      <div className="login-container">
        <h2>Login</h2>
        <Form>
          <Form.Group controlId="username">
            <Form.Label>Usuário</Form.Label>
            <Form.Control
              type="text"
              placeholder="Digite seu usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </Form.Group>
          <Form.Group controlId="password">
            <Form.Label>Senha</Form.Label>
            <Form.Control
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" onClick={handleLogin}>
            Entrar <FaSignInAlt />
          </Button>
        </Form>
      </div>
    </Container>
  );
}

export default Login;
