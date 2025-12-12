'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ChatBubble, TopBar, MessageInputBox, LoadingSkeleton } from '@/components';
import { useAuth, useSocket, useConversations } from '@/hooks';
import { useChatStore } from '@/store';
import { useAuthStore } from '@/store';

interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  senderName: string;
  content: string;
  type: string;
  created_at: string;
  is_read: boolean;
}

interface Conversation {
  id: string;
  user1_id: string;
  user2_id: string;
  user1: { id: string; username: string; email: string };
  user2: { id: string; username: string; email: string };
}

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const conversationId = params?.conversationId as string;
  const { user } = useAuthStore();
  const { fetchMessages, markAsRead } = useConversations();
  const { joinConversation, leaveConversation, sendMessage, onNewMessage, onUserTyping, onUserStopTyping, emitTyping, emitStopTyping } = useSocket();
  const { typingUsers, addTypingUser, removeTypingUser } = useChatStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient && !user) {
      router.push('/login');
    }
  }, [isClient, user, router]);

  useEffect(() => {
    if (!conversationId) return;

    const loadMessages = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await fetchMessages(conversationId, 50, 0);
        setMessages(result.messages || []);
        await markAsRead(conversationId);
        joinConversation(conversationId);
      } catch (err) {
        setError('Failed to load messages');
        console.error('Error loading messages:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadMessages();

    return () => {
      leaveConversation(conversationId);
    };
  }, [conversationId, fetchMessages, markAsRead, joinConversation, leaveConversation]);

  useEffect(() => {
    const unsubscribe = onNewMessage((message: Message) => {
      setMessages((prev) => [...prev, message]);
      setTimeout(() => scrollToBottom(), 100);
    });
    return unsubscribe;
  }, [onNewMessage]);

  useEffect(() => {
    const unsubscribe = onUserTyping((data) => {
      if (data.userId !== user?.id) {
        addTypingUser(data);
      }
    });
    return unsubscribe;
  }, [onUserTyping, addTypingUser, user?.id]);

  useEffect(() => {
    const unsubscribe = onUserStopTyping((data) => {
      removeTypingUser(data.userId);
    });
    return unsubscribe;
  }, [onUserStopTyping, removeTypingUser]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!conversationId || !user) return;

    try {
      setIsSending(true);
      emitStopTyping(conversationId);
      await sendMessage(conversationId, content, 'text');
    } catch (err) {
      setError('Failed to send message');
      console.error('Error sending message:', err);
    } finally {
      setIsSending(false);
    }
  };

  const handleTyping = () => {
    if (!conversationId) return;
    emitTyping(conversationId);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      emitStopTyping(conversationId);
    }, 3000);
  };

  if (!isClient || !user) {
    return null;
  }

  const otherUser = conversation
    ? conversation.user1_id === user.id
      ? conversation.user2
      : conversation.user1
    : null;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <TopBar
        title={otherUser?.username || 'Chat'}
        subtitle={typingUsers.length > 0 ? 'Typing...' : 'Online'}
        onBackClick={() => router.push('/')}
      />

      <div className="flex-1 overflow-y-auto bg-white">
        {isLoading ? (
          <div className="p-4 space-y-4">
            <LoadingSkeleton type="message" count={5} />
          </div>
        ) : messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500">
            No messages yet. Start the conversation!
          </div>
        ) : (
          <div className="p-4 space-y-4">
            {messages.map((message) => (
              <ChatBubble
                key={message.id}
                message={message.content}
                isOutgoing={message.sender_id === user.id}
                timestamp={new Date(message.created_at)}
                senderName={
                  message.sender_id !== user.id ? message.senderName : undefined
                }
                messageType={message.type as "text" | "image" | "video" | "gif" | "document" | "location"}
                isRead={message.is_read}
              />
            ))}
            {typingUsers.length > 0 && (
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <span>{typingUsers.map((u) => u.username).join(', ')} is typing</span>
                <div className="flex gap-1">
                  <span className="animate-bounce">•</span>
                  <span className="animate-bounce delay-100">•</span>
                  <span className="animate-bounce delay-200">•</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border-t border-red-200 text-red-700 px-4 py-3">
          {error}
        </div>
      )}

      <MessageInputBox
        onSend={handleSendMessage}
        disabled={isSending || isLoading}
        placeholder="Type your message..."
      />
    </div>
  );
}
