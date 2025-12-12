import { create } from 'zustand';

interface Typing {
  userId: string;
  username: string;
}

interface ChatStore {
  selectedConversationId: string | null;
  typingUsers: Typing[];
  messageInput: string;
  setSelectedConversation: (conversationId: string | null) => void;
  setMessageInput: (input: string) => void;
  addTypingUser: (user: Typing) => void;
  removeTypingUser: (userId: string) => void;
  clearTypingUsers: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  selectedConversationId: null,
  typingUsers: [],
  messageInput: '',
  setSelectedConversation: (conversationId) =>
    set({ selectedConversationId: conversationId }),
  setMessageInput: (input) => set({ messageInput: input }),
  addTypingUser: (user) =>
    set((state) => ({
      typingUsers: [
        ...state.typingUsers.filter((u) => u.userId !== user.userId),
        user,
      ],
    })),
  removeTypingUser: (userId) =>
    set((state) => ({
      typingUsers: state.typingUsers.filter((u) => u.userId !== userId),
    })),
  clearTypingUsers: () => set({ typingUsers: [] }),
}));
