import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import styled from 'styled-components';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const ProfileCard = styled.div`
  background-color: var(--color-card);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
`;

const Title = styled.h1`
  margin-bottom: 2rem;
  color: var(--color-text);
`;

const UserInfo = styled.div`
  margin-bottom: 1.5rem;
`;

const InfoItem = styled.div`
  margin-bottom: 0.5rem;
`;

const Label = styled.span`
  font-weight: 600;
  margin-right: 0.5rem;
`;

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Container>
        <Title>Профиль</Title>
        <ProfileCard>
          <p>Пожалуйста, войдите в систему</p>
        </ProfileCard>
      </Container>
    );
  }

  return (
    <Container>
      <Title>Профиль</Title>
      <ProfileCard>
        <UserInfo>
          <InfoItem>
            <Label>Имя пользователя:</Label>
            <span>{user.username}</span>
          </InfoItem>
          <InfoItem>
            <Label>Email:</Label>
            <span>{user.email}</span>
          </InfoItem>
          <InfoItem>
            <Label>ID:</Label>
            <span>{user.id}</span>
          </InfoItem>
        </UserInfo>
        
        <div>
          <h3>Статистика</h3>
          <p>Просмотрено фильмов: 0</p>
          <p>В списке "Хочу посмотреть": 0</p>
          <p>Создано комнат: 0</p>
        </div>
      </ProfileCard>
    </Container>
  );
};

export default Profile;