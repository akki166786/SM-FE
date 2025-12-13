import { useEffect, useRef, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '@/store/authStore';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL;

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const { token } = useAuthStore();

  useEffect(() => {
    if (!token || socketRef.current?.connected) return;

    socketRef.current = io(SOCKET_URL, {
      auth: { token },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [token]);

  const joinConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit('join_conversation', conversationId);
  }, []);

  const leaveConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit('leave_conversation', conversationId);
  }, []);

  const sendMessage = useCallback(
    (
      conversationId: string,
      content: string,
      type: string = 'text'
    ) => {
      return new Promise((resolve, reject) => {
        socketRef.current?.emit(
          'send_message',
          {
            conversation_id: conversationId,
            content,
            type,
          },
          (response: { success: boolean; error?: string; message?: any }) => {
            if (response.success) {
              resolve(response.message);
            } else {
              reject(new Error(response.error || 'Failed to send message'));
            }
          }
        );
      });
    },
    []
  );

  const onNewMessage = useCallback(
    (callback: (message: any) => void): (() => void) => {
      socketRef.current?.on('new_message', callback);
      return () => socketRef.current?.off('new_message', callback);
    },
    []
  );

  const onUserTyping = useCallback(
    (callback: (data: { userId: string; username: string }) => void): (() => void) => {
      socketRef.current?.on('user_typing', callback);
      return () => socketRef.current?.off('user_typing', callback);
    },
    []
  );

  const onUserStopTyping = useCallback(
    (callback: (data: { userId: string }) => void): (() => void) => {
      socketRef.current?.on('user_stop_typing', callback);
      return () => socketRef.current?.off('user_stop_typing', callback);
    },
    []
  );

  const emitTyping = useCallback((conversationId: string) => {
    socketRef.current?.emit('typing', conversationId);
  }, []);

  const emitStopTyping = useCallback((conversationId: string) => {
    socketRef.current?.emit('stop_typing', conversationId);
  }, []);

  return {
    socket: socketRef.current,
    joinConversation,
    leaveConversation,
    sendMessage,
    onNewMessage,
    onUserTyping,
    onUserStopTyping,
    emitTyping,
    emitStopTyping,
  };
}
