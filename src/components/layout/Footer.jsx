import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: var(--color-card);
  border-top: 1px solid var(--color-border);
  padding: 2rem;
  text-align: center;
  color: var(--color-text-secondary);
  margin-top: auto;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <p>ВечерКом &copy; 2024 - Выбирай фильмы с друзьями</p>
    </FooterContainer>
  );
};

export default Footer;"" 
