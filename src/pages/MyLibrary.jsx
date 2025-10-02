import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import FilmGrid from '../components/films/FilmGrid';
import FilmFilters from '../components/films/FilmFilters';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const Title = styled.h1`
  margin-bottom: 2rem;
  color: var(--color-text);
`;

const Stats = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`;

const StatCard = styled.div`
  background-color: var(--color-card);
  padding: 1rem 1.5rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  text-align: center;
  min-width: 120px;
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-primary);
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: var(--color-text-secondary);
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: var(--color-text-secondary);
`;

const MyLibrary = () => {
  const [filters, setFilters] = useState({
    status: 'all',
    sortBy: 'title',
    maxDuration: ''
  });

  // Демо данные библиотеки
  const [libraryFilms, setLibraryFilms] = useState([
    { 
      id: 1, 
      title: "Интерстеллар", 
      year: 2014, 
      duration: 169, 
      genres: ["фантастика", "драма"],
      status: "watched",
      rating: 4.8
    },
    { 
      id: 2, 
      title: "Начало", 
      year: 2010, 
      duration: 148, 
      genres: ["фантастика", "боевик"],
      status: "planned",
      rating: 4.7
    },
    { 
      id: 3, 
      title: "Короткометражка", 
      year: 2023, 
      duration: 45, 
      genres: ["драма"],
      status: "planned", 
      rating: 4.2
    },
    { 
      id: 4, 
      title: "Ла-Ла Ленд", 
      year: 2016, 
      duration: 128, 
      genres: ["романтика", "мюзикл"],
      status: "watched",
      rating: 4.3
    },
    { 
      id: 5, 
      title: "Оно", 
      year: 2017, 
      duration: 135, 
      genres: ["ужасы"],
      status: "planned",
      rating: 4.0
    },
    { 
      id: 6, 
      title: "Мстители: Финал", 
      year: 2019, 
      duration: 181, 
      genres: ["фантастика", "боевик"],
      status: "favorites",
      rating: 4.5
    }
  ]);

  const handleFilmClick = (film) => {
    console.log('Выбран фильм из библиотеки:', film);
    // Здесь будет логика открытия деталей фильма
  };

  // Фильтрация и сортировка фильмов
  const filteredFilms = libraryFilms
    .filter(film => {
      if (filters.status !== 'all' && film.status !== filters.status) return false;
      if (filters.genre && !film.genres.includes(filters.genre)) return false;
      if (filters.maxDuration && film.duration > filters.maxDuration) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === 'year') return b.year - a.year;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'duration') return b.duration - a.duration;
      return a.title.localeCompare(b.title);
    });

  // Статистика
  const stats = {
    total: libraryFilms.length,
    watched: libraryFilms.filter(f => f.status === 'watched').length,
    planned: libraryFilms.filter(f => f.status === 'planned').length,
    favorites: libraryFilms.filter(f => f.status === 'favorites').length
  };

  return (
    <Container>
      <Title>Моя библиотека</Title>
      
      <Stats>
        <StatCard>
          <StatNumber>{stats.total}</StatNumber>
          <StatLabel>Всего фильмов</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.watched}</StatNumber>
          <StatLabel>Просмотрено</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.planned}</StatNumber>
          <StatLabel>Запланировано</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.favorites}</StatNumber>
          <StatLabel>Избранное</StatLabel>
        </StatCard>
      </Stats>
      
      <FilmFilters filters={filters} onFiltersChange={setFilters} />

      {filteredFilms.length === 0 ? (
        <EmptyState>
          <h3>Фильмы не найдены</h3>
          <p>Попробуйте изменить параметры фильтрации</p>
        </EmptyState>
      ) : (
        <FilmGrid films={filteredFilms} onFilmClick={handleFilmClick} />
      )}
    </Container>
  );
};

export default MyLibrary;