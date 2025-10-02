import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import FilmGrid from '../components/films/FilmGrid';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const Hero = styled.section`
  text-align: center;
  margin-bottom: 3rem;
  padding: 3rem 1rem;
  background: linear-gradient(135deg, var(--color-primary) 0%, #8b5cf6 100%);
  border-radius: 16px;
  color: white;
`;

const HeroTitle = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`;

const CTAButton = styled(Link)`
  display: inline-block;
  background: white;
  color: var(--color-primary);
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const Section = styled.section`
  margin-bottom: 3rem;
`;

const SectionTitle = styled.h2`
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  color: var(--color-text);
`;

const Home = () => {
  const featuredFilms = [
    { id: 1, title: "Интерстеллар", year: 2014, duration: 169, rating: 4.8 },
    { id: 2, title: "Начало", year: 2010, duration: 148, rating: 4.7 },
    { id: 3, title: "Побег из Шоушенка", year: 1994, duration: 142, rating: 4.9 },
    { id: 4, title: "Крестный отец", year: 1972, duration: 175, rating: 4.8 }
  ];

  const handleFilmClick = (film) => {
    console.log('Выбран фильм:', film);
  };

  return (
    <Container>
      <Hero>
        <HeroTitle>ВечерКом</HeroTitle>
        <HeroSubtitle>
          Найди идеальный фильм для любого вечера. Сохраняй, обсуждай, выбирай вместе с друзьями.
        </HeroSubtitle>
        <CTAButton to="/my-library">
          Начать использовать
        </CTAButton>
      </Hero>

      <Section>
        <SectionTitle>Рекомендуем к просмотру</SectionTitle>
        <FilmGrid films={featuredFilms} onFilmClick={handleFilmClick} />
      </Section>
    </Container>
  );
};

export default Home;