import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 400px;
  margin: 2rem auto;
  padding: 2rem;
`;

const Form = styled.form`
  background-color: var(--color-card);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: 2rem;
  color: var(--color-text);
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  margin-bottom: 1rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-bg);
  color: var(--color-text);
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const Button = styled.button`
  width: 100%;
  background-color: var(--color-primary);
  color: white;
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: var(--color-primary-hover);
  }
`;

const DemoButton = styled.button`
  width: 100%;
  background-color: var(--color-border);
  color: var(--color-text);
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  margin-top: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: var(--color-text-secondary);
  }
`;

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Демо-логин (в реальном приложении здесь был бы запрос к API)
    const userData = {
      username: formData.email.split('@')[0] || 'Пользователь',
      email: formData.email
    };
    
    login(userData);
    navigate('/');
  };

  const handleDemoLogin = () => {
    // Быстрый вход для демонстрации
    const demoUser = {
      username: 'Демо пользователь',
      email: 'demo@vecher.com'
    };
    
    login(demoUser);
    navigate('/');
  };

  return (
    <Container>
      <Form onSubmit={handleSubmit}>
        <Title>Вход в ВечерКом</Title>
        <Input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          required
        />
        <Input
          type="password"
          placeholder="Пароль"
          value={formData.password}
          onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
          required
        />
        <Button type="submit">Войти</Button>
        
        <DemoButton type="button" onClick={handleDemoLogin}>
          Быстрый демо-вход
        </DemoButton>
      </Form>
    </Container>
  );
};

export default Login;