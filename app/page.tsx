'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ConversationCard, Button, LoadingSkeleton } from '@/components';
import { useAuth, useConversations } from '@/hooks';
import { useAuthStore } from '@/store';

export default function HomePage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { conversations, isLoading } = useConversations();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !user) {
      router.push('/login');
    }
  }, [isClient, user, router]);

  if (!isClient) return null;

  if (!user) {
    return null;
  }

  const handleConversationClick = (conversationId: string) => {
    router.push(`/chat/${conversationId}`);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
            <p className="text-sm text-gray-600">Welcome, {user.username}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/search">
              <Button>Search Users</Button>
            </Link>
            <button
              onClick={() => {
                useAuthStore.setState({ user: null, token: null });
                router.push('/login');
              }}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="max-w-4xl mx-auto">
            <LoadingSkeleton type="conversation" count={5} />
          </div>
        ) : conversations.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-gray-500 text-lg mb-4">No conversations yet</p>
              <Link href="/search">
                <Button>Start a conversation</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto border border-gray-200 bg-white">
            {conversations.map((conversation) => {
              const otherUser =
                conversation.user1_id === user?.id
                  ? conversation.user2
                  : conversation.user1;
              const lastMessage = conversation.messages[0];

              return (
                <ConversationCard
                  key={conversation.id}
                  id={conversation.id}
                  username={otherUser.username}
                  lastMessage={lastMessage?.content}
                  timestamp={
                    lastMessage
                      ? new Date(lastMessage.created_at)
                      : new Date(conversation.created_at)
                  }
                  onClick={handleConversationClick}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
