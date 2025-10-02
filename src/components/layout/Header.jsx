import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: var(--color-card);
  border-bottom: 1px solid var(--color-border);
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--color-primary);
  text-decoration: none;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.5rem;
  align-items: center;
`;

const StyledLink = styled(Link)`
  color: var(--color-text);
  text-decoration: none;
  transition: opacity 0.2s;

  &:hover {
    opacity: 0.7;
  }
`;

const ThemeToggle = styled.button`
  background: none;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  padding: 0.5rem;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
`;

const LogoutButton = styled.button`
  background: none;
  border: none;
  color: var(--color-text);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--color-border);
  }
`;

const Header = () => {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <HeaderContainer>
      <Logo to="/">ВечерКом</Logo>
      <Nav>
        <StyledLink to="/">Главная</StyledLink>
        {user ? (
          <>
            <StyledLink to="/my-library">Моя библиотека</StyledLink>
            <StyledLink to="/create-room">Создать комнату</StyledLink>
            <StyledLink to="/profile">Профиль</StyledLink>
            <LogoutButton onClick={logout}>Выйти</LogoutButton>
          </>
        ) : (
          <StyledLink to="/login">Войти</StyledLink>
        )}
        <ThemeToggle onClick={toggleTheme}>
          {isDark ? '☀️' : '🌙'}
        </ThemeToggle>
      </Nav>
    </HeaderContainer>
  );
};

export default Header;