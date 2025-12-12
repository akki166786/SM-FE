import type { Meta, StoryObj } from '@storybook/react';
import { ChatBubble } from './ChatBubble';

const meta = {
  title: 'Components/ChatBubble',
  component: ChatBubble,
  tags: ['autodocs'],
  argTypes: {
    isOutgoing: { control: 'boolean' },
    messageType: {
      control: 'select',
      options: ['text', 'image', 'video', 'gif', 'document', 'location'],
    },
    isRead: { control: 'boolean' },
  },
} satisfies Meta<typeof ChatBubble>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IncomingText: Story = {
  args: {
    message: 'Hey! How are you doing?',
    isOutgoing: false,
    senderName: 'John Doe',
    timestamp: new Date(),
  },
};

export const OutgoingText: Story = {
  args: {
    message: 'I am doing great! Thanks for asking.',
    isOutgoing: true,
    timestamp: new Date(),
    isRead: true,
  },
};

export const IncomingUnread: Story = {
  args: {
    message: 'Did you see the latest update?',
    isOutgoing: false,
    senderName: 'Jane Smith',
    timestamp: new Date(Date.now() - 3600000),
    isRead: false,
  },
};

export const OutgoingUnread: Story = {
  args: {
    message: 'I will check it out soon!',
    isOutgoing: true,
    timestamp: new Date(),
    isRead: false,
  },
};

export const LongMessage: Story = {
  args: {
    message:
      'This is a longer message to test how the chat bubble handles text wrapping and multiple lines. It should break words properly and maintain readability.',
    isOutgoing: false,
    senderName: 'Alice Johnson',
    timestamp: new Date(),
  },
};
