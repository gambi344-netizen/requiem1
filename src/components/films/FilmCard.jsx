import React from 'react';
import styled from 'styled-components';
import QuickActions from './QuickActions';

const Card = styled.div`
  background-color: var(--color-card);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  position: relative;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const Poster = styled.div`
  width: 100%;
  height: 300px;
  background: linear-gradient(45deg, var(--color-primary), #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  position: relative;
  overflow: hidden;
`;

const PosterImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const PosterPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(45deg, var(--color-primary), #8b5cf6);
  color: white;
  font-size: 1.2rem;
`;

const ActionsOverlay = styled.div`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${Card}:hover & {
    opacity: 1;
  }
`;

const Info = styled.div`
  padding: 1rem;
`;

const Title = styled.h3`
  margin-bottom: 0.5rem;
  font-size: 1rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`;

const Year = styled.span`
  color: var(--color-primary);
  font-size: 0.9rem;
  font-weight: 500;
`;

const Duration = styled.span`
  color: var(--color-text-secondary);
  font-size: 0.8rem;
`;

const Genres = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.5rem;
`;

const GenreTag = styled.span`
  background-color: var(--color-primary);
  color: white;
  padding: 0.2rem 0.5rem;
  border-radius: 12px;
  font-size: 0.7rem;
  opacity: 0.8;
`;

const FilmCard = ({ film, onClick, showActions = true }) => {
  const demoFilm = {
    id: film?.id || 1,
    title: film?.title || "Название фильма",
    year: film?.year || 2024,
    duration: film?.duration || 120,
    genres: film?.genres || ["драма", "комедия"],
    posterUrl: film?.posterUrl || null
  };

  const handleClick = () => {
    if (onClick) {
      onClick(demoFilm);
    }
  };

  return (
    <Card onClick={handleClick}>
      <Poster>
        {demoFilm.posterUrl ? (
          <PosterImage src={demoFilm.posterUrl} alt={demoFilm.title} />
        ) : (
          <PosterPlaceholder>
            {demoFilm.title}
          </PosterPlaceholder>
        )}
        
        {showActions && (
          <ActionsOverlay>
            <QuickActions filmId={demoFilm.id} />
          </ActionsOverlay>
        )}
      </Poster>
      
      <Info>
        <Title>{demoFilm.title}</Title>
        <Meta>
          <Year>{demoFilm.year}</Year>
          <Duration>{demoFilm.duration} мин</Duration>
        </Meta>
        
        {demoFilm.genres && demoFilm.genres.length > 0 && (
          <Genres>
            {demoFilm.genres.slice(0, 2).map((genre, index) => (
              <GenreTag key={index}>{genre}</GenreTag>
            ))}
            {demoFilm.genres.length > 2 && (
              <GenreTag>+{demoFilm.genres.length - 2}</GenreTag>
            )}
          </Genres>
        )}
      </Info>
    </Card>
  );
};

export default FilmCard;