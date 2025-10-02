import React, { useState } from 'react';
import styled from 'styled-components';

const ActionsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  background: rgba(0, 0, 0, 0.8);
  padding: 0.5rem;
  border-radius: 8px;
  backdrop-filter: blur(10px);
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: all 0.2s ease;
  font-size: 1.2rem;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
  }

  ${props => props.active && `
    color: var(--color-primary);
  `}
`;

const QuickActions = ({ filmId }) => {
  const [actions, setActions] = useState({
    liked: false,
    watched: false,
    saved: false
  });

  const handleAction = (actionType) => {
    setActions(prev => ({
      ...prev,
      [actionType]: !prev[actionType]
    }));
    
    // Здесь будет логика сохранения в базу данных
    console.log(`${actionType} для фильма ${filmId}:`, !actions[actionType]);
  };

  return (
    <ActionsContainer>
      <ActionButton 
        active={actions.liked}
        onClick={() => handleAction('liked')}
        title="Нравится"
      >
        {actions.liked ? '❤️' : '🤍'}
      </ActionButton>
      
      <ActionButton 
        active={actions.watched}
        onClick={() => handleAction('watched')}
        title="Просмотрено"
      >
        {actions.watched ? '✅' : '👁️'}
      </ActionButton>
      
      <ActionButton 
        active={actions.saved}
        onClick={() => handleAction('saved')}
        title="Сохранить"
      >
        {actions.saved ? '⭐' : '☆'}
      </ActionButton>
    </ActionsContainer>
  );
};

export default QuickActions;"" 
