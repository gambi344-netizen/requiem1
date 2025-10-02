import React from 'react';
import styled from 'styled-components';
import FilmCard from './FilmCard';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
  }
`;

const FilmGrid = ({ films, onFilmClick }) => {
  // Временные данные для демонстрации
  const demoFilms = films && films.length > 0 ? films : [
    { id: 1, title: "Интерстеллар", year: 2014, duration: 169, genres: ["фантастика", "драма"] },
    { id: 2, title: "Начало", year: 2010, duration: 148, genres: ["фантастика", "боевик"] },
    { id: 3, title: "Побег из Шоушенка", year: 1994, duration: 142, genres: ["драма"] },
    { id: 4, title: "Крестный отец", year: 1972, duration: 175, genres: ["драма", "криминал"] },
    { id: 5, title: "Темный рыцарь", year: 2008, duration: 152, genres: ["боевик", "драма"] },
    { id: 6, title: "Форрест Гамп", year: 1994, duration: 142, genres: ["драма", "комедия"] }
  ];

  return (
    <Grid>
      {demoFilms.map(film => (
        <FilmCard 
          key={film.id} 
          film={film}
          onClick={() => onFilmClick && onFilmClick(film)}
        />
      ))}
    </Grid>
  );
};

export default FilmGrid;"" 
