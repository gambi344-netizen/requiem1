import React, { createContext, useContext, useState, useEffect } from 'react';
import { useSocket } from '../hooks/useRooms';

const RoomContext = createContext();

export const useRoom = () => useContext(RoomContext);

export const RoomProvider = ({ children }) => {
  const [currentRoom, setCurrentRoom] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [votes, setVotes] = useState({});
  const { socket, connect, disconnect } = useSocket();

  const joinRoom = (roomId, user) => {
    connect(roomId, user);
  };

  const leaveRoom = () => {
    disconnect();
    setCurrentRoom(null);
    setParticipants([]);
    setVotes({});
  };

  const voteForMovie = (movieId) => {
    if (socket && currentRoom) {
      socket.emit('vote', { roomId: currentRoom.id, movieId });
    }
  };

  useEffect(() => {
    if (socket) {
      socket.on('roomUpdate', (data) => {
        setCurrentRoom(data.room);
        setParticipants(data.participants);
        setVotes(data.votes);
      });

      socket.on('userJoined', (user) => {
        setParticipants(prev => [...prev, user]);
      });

      socket.on('userLeft', (userId) => {
        setParticipants(prev => prev.filter(p => p.id !== userId));
      });

      socket.on('voteUpdate', (newVotes) => {
        setVotes(newVotes);
      });
    }

    return () => {
      if (socket) {
        socket.off('roomUpdate');
        socket.off('userJoined');
        socket.off('userLeft');
        socket.off('voteUpdate');
      }
    };
  }, [socket]);

  const value = {
    currentRoom,
    participants,
    votes,
    joinRoom,
    leaveRoom,
    voteForMovie,
    isConnected: !!socket
  };

  return (
    <RoomContext.Provider value={value}>
      {children}
    </RoomContext.Provider>
  );
};"" 
