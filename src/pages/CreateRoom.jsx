import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const Form = styled.form`
  background-color: var(--color-card);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
`;

const Title = styled.h1`
  margin-bottom: 2rem;
  color: var(--color-text);
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--color-text);
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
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

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background-color: var(--color-bg);
  color: var(--color-text);
  font-size: 1rem;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const Button = styled.button`
  background-color: var(--color-primary);
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.3s ease;

  &:hover {
    opacity: 0.9;
  }
`;

const CreateRoom = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    maxDuration: 120,
    maxParticipants: 8
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Генерируем случайный ID комнаты
    const roomId = Math.random().toString(36).substring(2, 8);
    
    // В реальном приложении здесь был бы запрос к API
    console.log('Создана комната:', { ...formData, roomId });
    
    // Переходим в комнату
    navigate(`/room/${roomId}`);
  };

  return (
    <Container>
      <Title>Создать комнату для выбора фильма</Title>
      
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label htmlFor="name">Название комнаты</Label>
          <Input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="Например: Киновечер с друзьями"
            required
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="description">Описание (необязательно)</Label>
          <Input
            type="text"
            id="description"
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            placeholder="Краткое описание вашего киновечера"
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="maxDuration">Максимальная длительность фильма</Label>
          <Select
            id="maxDuration"
            value={formData.maxDuration}
            onChange={(e) => setFormData(prev => ({ ...prev, maxDuration: Number(e.target.value) }))}
          >
            <option value={60}>до 1 часа</option>
            <option value={90}>до 1.5 часов</option>
            <option value={120}>до 2 часов</option>
            <option value={150}>до 2.5 часов</option>
            <option value={180}>до 3 часов</option>
            <option value={0}>любая длительность</option>
          </Select>
        </FormGroup>

        <FormGroup>
          <Label htmlFor="maxParticipants">Максимум участников</Label>
          <Select
            id="maxParticipants"
            value={formData.maxParticipants}
            onChange={(e) => setFormData(prev => ({ ...prev, maxParticipants: Number(e.target.value) }))}
          >
            <option value={4}>4 человека</option>
            <option value={6}>6 человек</option>
            <option value={8}>8 человек</option>
            <option value={12}>12 человек</option>
          </Select>
        </FormGroup>

        <Button type="submit">Создать комнату</Button>
      </Form>
    </Container>
  );
};

export default CreateRoom;