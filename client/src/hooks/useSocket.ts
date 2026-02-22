import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const useSocket = (roomId?: string) => {
    const [socket, setSocket] = useState<Socket | null>(null);

    useEffect(() => {
        const s = io(SOCKET_URL);
        setSocket(s);

        if (roomId) {
            s.emit('join-room', roomId);
        }

        return () => {
            s.disconnect();
        };
    }, [roomId]);

    return socket;
};
