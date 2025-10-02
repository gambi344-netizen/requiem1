import { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';

export const useSocket = () => {
  const [socket, setSocket] = useState(null);
  const socketRef = useRef(null);

  const connect = (roomId, user) => {
    if (socketRef.current) return;

    const newSocket = io('http://localhost:3001', {
      query: { roomId, userId: user.id, username: user.username }
    });

    socketRef.current = newSocket;
    setSocket(newSocket);
  };

  const disconnect = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      setSocket(null);
    }
  };

  useEffect(() => {
    return () => disconnect();
  }, []);

  return { socket, connect, disconnect };
};

export const useRooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  const createRoom = async (roomData) => {
    setLoading(true);
    try {
      const response = await roomsAPI.createRoom(roomData);
      setRooms(prev => [...prev, response.data]);
      return { success: true, room: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Ошибка создания комнаты' 
      };
    } finally {
      setLoading(false);
    }
  };

  const getRoom = async (roomId) => {
    try {
      const response = await roomsAPI.getRoom(roomId);
      return { success: true, room: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Ошибка загрузки комнаты' 
      };
    }
  };

  return {
    rooms,
    loading,
    createRoom,
    getRoom
  };
};"" 
