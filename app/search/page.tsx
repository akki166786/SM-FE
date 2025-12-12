'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { TextInput, Button, LoadingSkeleton, TopBar } from '@/components';
import { useAuthStore } from '@/store';
import { useConversations } from '@/hooks';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface SearchUser {
  id: string;
  username: string;
  email: string;
}

export default function SearchPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const { createConversation } = useConversations();
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<SearchUser[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !user) {
      router.push('/login');
    }
  }, [isClient, user, router]);

  useEffect(() => {
    const delayTimer = setTimeout(() => {
      if (searchQuery.trim()) {
        searchUsers(searchQuery);
      } else {
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(delayTimer);
  }, [searchQuery]);

  const searchUsers = async (query: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/api/users/search`, {
        params: { username: query },
        headers: { Authorization: `Bearer ${token}` },
      });
      setResults(response.data.data);
    } catch (err) {
      const errorMessage =
        axios.isAxiosError(err) && err.response?.data?.error
          ? err.response.data.error
          : 'Failed to search users';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartConversation = async (userId: string) => {
    try {
      const conversation = await createConversation(userId);
      router.push(`/chat/${conversation.id}`);
    } catch (err) {
      setError('Failed to start conversation');
    }
  };

  if (!isClient || !user) {
    return null;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <TopBar
        title="Search Users"
        onBackClick={() => router.push('/')}
      />

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-4">
          <TextInput
            placeholder="Search by username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mb-6"
          />

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {isLoading ? (
            <LoadingSkeleton type="conversation" count={3} />
          ) : results.length === 0 && !searchQuery ? (
            <div className="text-center text-gray-500 py-12">
              Start typing to search for users
            </div>
          ) : results.length === 0 ? (
            <div className="text-center text-gray-500 py-12">
              No users found
            </div>
          ) : (
            <div className="space-y-2">
              {results.map((searchUser) => (
                <div
                  key={searchUser.id}
                  className="bg-white p-4 rounded-lg border border-gray-200 flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {searchUser.username}
                    </h3>
                    <p className="text-sm text-gray-600">{searchUser.email}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleStartConversation(searchUser.id)}
                  >
                    Chat
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
