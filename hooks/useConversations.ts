import { useState, useCallback, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/authStore';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface User {
  id: string;
  username: string;
  email: string;
}

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  type: string;
  created_at: string;
  is_read: boolean;
}

interface Conversation {
  id: string;
  user1_id: string;
  user2_id: string;
  user1: User;
  user2: User;
  messages: Message[];
  created_at: string;
}

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token } = useAuthStore();

  const axiosConfig = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const fetchConversations = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get(
        `${API_URL}/api/conversations`,
        axiosConfig
      );
      setConversations(response.data.data);
    } catch (err) {
      const errorMessage =
        axios.isAxiosError(err) && err.response?.data?.error
          ? err.response.data.error
          : 'Failed to fetch conversations';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  const createConversation = useCallback(
    async (participantId: string) => {
      try {
        setError(null);
        const response = await axios.post(
          `${API_URL}/api/conversations`,
          { participantId },
          axiosConfig
        );
        setConversations((prev) => [response.data.data, ...prev]);
        return response.data.data;
      } catch (err) {
        const errorMessage =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Failed to create conversation';
        setError(errorMessage);
        throw err;
      }
    },
    [token]
  );

  const fetchMessages = useCallback(
    async (conversationId: string, limit?: number, offset?: number) => {
      try {
        setError(null);
        const response = await axios.get(
          `${API_URL}/api/messages/${conversationId}`,
          {
            ...axiosConfig,
            params: { limit, offset },
          }
        );
        return response.data.data;
      } catch (err) {
        const errorMessage =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Failed to fetch messages';
        setError(errorMessage);
        throw err;
      }
    },
    [token]
  );

  const markAsRead = useCallback(
    async (conversationId: string) => {
      try {
        setError(null);
        await axios.put(
          `${API_URL}/api/messages/${conversationId}/read`,
          {},
          axiosConfig
        );
      } catch (err) {
        const errorMessage =
          axios.isAxiosError(err) && err.response?.data?.error
            ? err.response.data.error
            : 'Failed to mark as read';
        setError(errorMessage);
      }
    },
    [token]
  );

  useEffect(() => {
    if (token) {
      fetchConversations();
    }
  }, [token, fetchConversations]);

  return {
    conversations,
    isLoading,
    error,
    fetchConversations,
    createConversation,
    fetchMessages,
    markAsRead,
  };
}
