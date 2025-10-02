import React from 'react';
import styled from 'styled-components';

const FiltersContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  align-items: center;
`;

const Select = styled.select`
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background-color: var(--color-card);
  color: var(--color-text);
  min-width: 150px;
  cursor: pointer;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
  }
`;

const TimeFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background-color: var(--color-card);
`;

const TimeInput = styled.input`
  border: none;
  background: transparent;
  color: var(--color-text);
  width: 60px;
  text-align: center;
  font-size: 1rem;

  &:focus {
    outline: none;
  }

  /* Убираем стрелки у number input */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type=number] {
    -moz-appearance: textfield;
  }
`;

const FilmFilters = ({ filters, onFiltersChange }) => {
  const handleFilterChange = (filterName, value) => {
    onFiltersChange({
      ...filters,
      [filterName]: value
    });
  };

  return (
    <FiltersContainer>
      <Select 
        value={filters.genre || ''} 
        onChange={(e) => handleFilterChange('genre', e.target.value)}
      >
        <option value="">Все жанры</option>
        <option value="комедия">Комедия</option>
        <option value="драма">Драма</option>
        <option value="ужасы">Ужасы</option>
        <option value="романтика">Романтика</option>
        <option value="фантастика">Фантастика</option>
        <option value="боевик">Боевик</option>
        <option value="триллер">Триллер</option>
        <option value="детектив">Детектив</option>
      </Select>

      <Select 
        value={filters.status || 'all'} 
        onChange={(e) => handleFilterChange('status', e.target.value)}
      >
        <option value="all">Все фильмы</option>
        <option value="watched">Просмотрено</option>
        <option value="planned">Запланировано</option>
        <option value="favorites">Избранное</option>
      </Select>

      <Select 
        value={filters.sortBy || 'title'} 
        onChange={(e) => handleFilterChange('sortBy', e.target.value)}
      >
        <option value="title">По названию</option>
        <option value="year">По году</option>
        <option value="rating">По рейтингу</option>
        <option value="duration">По длительности</option>
      </Select>

      <TimeFilter>
        <span>До</span>
        <TimeInput 
          type="number"
          placeholder="120"
          value={filters.maxDuration || ''}
          onChange={(e) => handleFilterChange('maxDuration', e.target.value ? Number(e.target.value) : '')}
          min="30"
          max="300"
        />
        <span>мин</span>
      </TimeFilter>

      {filters.maxDuration && (
        <button 
          onClick={() => handleFilterChange('maxDuration', '')}
          style={{
            background: 'var(--color-error)',
            color: 'white',
            border: 'none',
            padding: '0.5rem',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Сбросить время
        </button>
      )}
    </FiltersContainer>
  );
};

export default FilmFilters;"" 
