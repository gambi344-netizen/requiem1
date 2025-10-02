import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import FilmGrid from '../components/films/FilmGrid';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
`;

const RoomHeader = styled.div`
  background-color: var(--color-card);
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border: 1px solid var(--color-border);
`;

const RoomTitle = styled.h1`
  margin-bottom: 0.5rem;
  color: var(--color-text);
`;

const RoomDescription = styled.p`
  color: var(--color-text-secondary);
  margin-bottom: 1rem;
`;

const ParticipantsSection = styled.div`
  margin-bottom: 2rem;
`;

const ParticipantsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
`;

const ParticipantCard = styled.div`
  background-color: var(--color-bg);
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const VoteSection = styled.div`
  background-color: var(--color-card);
  padding: 2rem;
  border-radius: 12px;
  border: 1px solid var(--color-border);
`;

const VoteResults = styled.div`
  margin-top: 2rem;
`;

const VoteItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: var(--color-bg);
  margin-bottom: 0.5rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
`;

const ShareLink = styled.div`
  background-color: var(--color-bg);
  padding: 1rem;
  border-radius: 8px;
  margin-top: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const CopyButton = styled.button`
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const Room = () => {
  const { roomId } = useParams();
  const [room, setRoom] = useState(null);
  const [votes, setVotes] = useState({});
  const [selectedFilm, setSelectedFilm] = useState(null);

  // Демо данные комнаты
  useEffect(() => {
    const demoRoom = {
      id: roomId,
      name: 'Киновечер с друзьями',
      description: 'Выбираем фильм на пятницу',
      maxDuration: 120,
      participants: [
        { id: 1, username: 'Анна' },
        { id: 2, username: 'Михаил' },
        { id: 3, username: 'Светлана' }
      ]
    };
    setRoom(demoRoom);
  }, [roomId]);

  const handleVote = (film) => {
    setSelectedFilm(film);
    setVotes(prev => ({
      ...prev,
      [film.id]: (prev[film.id] || 0) + 1
    }));
  };

  const getVoteCount = (filmId) => {
    return votes[filmId] || 0;
  };

  const shareUrl = `${window.location.origin}/room/${roomId}`;

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert('Ссылка скопирована! Отправьте друзьям.');
  };

  if (!room) {
    return <Container>Загрузка комнаты...</Container>;
  }

  const suggestedFilms = [
    { id: 1, title: "Интерстеллар", year: 2014, duration: 169, genres: ["фантастика", "драма"] },
    { id: 2, title: "Начало", year: 2010, duration: 148, genres: ["фантастика", "боевик"] },
    { id: 3, title: "Побег из Шоушенка", year: 1994, duration: 142, genres: ["драма"] },
    { id: 4, title: "Крестный отец", year: 1972, duration: 175, genres: ["драма", "криминал"] }
  ];

  return (
    <Container>
      <RoomHeader>
        <RoomTitle>{room.name}</RoomTitle>
        {room.description && (
          <RoomDescription>{room.description}</RoomDescription>
        )}
        
        <ShareLink>
          <span>Пригласите друзей: {shareUrl}</span>
          <CopyButton onClick={copyShareLink}>Копировать ссылку</CopyButton>
        </ShareLink>
      </RoomHeader>

      <ParticipantsSection>
        <h2>Участники ({room.participants.length})</h2>
        <ParticipantsGrid>
          {room.participants.map(participant => (
            <ParticipantCard key={participant.id}>
              <div>👤</div>
              <div>{participant.username}</div>
            </ParticipantCard>
          ))}
        </ParticipantsGrid>
      </ParticipantsSection>

      <VoteSection>
        <h2>Предложенные фильмы</h2>
        <p>Нажмите на фильм, чтобы проголосовать за него</p>
        
        <FilmGrid 
          films={suggestedFilms}
          onFilmClick={handleVote}
        />

        {selectedFilm && (
          <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'var(--color-success)', color: 'white', borderRadius: '8px' }}>
            Вы проголосовали за: <strong>{selectedFilm.title}</strong>
          </div>
        )}

        <VoteResults>
          <h3>Результаты голосования</h3>
          {suggestedFilms
            .filter(film => getVoteCount(film.id) > 0)
            .sort((a, b) => getVoteCount(b.id) - getVoteCount(a.id))
            .map(film => (
              <VoteItem key={film.id}>
                <span>{film.title}</span>
                <span>{getVoteCount(film.id)} голосов</span>
              </VoteItem>
            ))
          }
        </VoteResults>
      </VoteSection>
    </Container>
  );
};

export default Room;