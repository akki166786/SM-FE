import type { Meta, StoryObj } from '@storybook/react';
import { ConversationCard } from './ConversationCard';

const meta = {
  title: 'Components/ConversationCard',
  component: ConversationCard,
  tags: ['autodocs'],
  argTypes: {
    isActive: { control: 'boolean' },
  },
} satisfies Meta<typeof ConversationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: '1',
    username: 'John Doe',
    lastMessage: 'Hey! How are you?',
    timestamp: new Date(Date.now() - 300000),
  },
};

export const WithUnread: Story = {
  args: {
    id: '2',
    username: 'Jane Smith',
    lastMessage: 'Did you finish the project?',
    timestamp: new Date(Date.now() - 3600000),
    unreadCount: 3,
  },
};

export const Active: Story = {
  args: {
    id: '3',
    username: 'Alice Johnson',
    lastMessage: 'See you tomorrow!',
    timestamp: new Date(Date.now() - 86400000),
    isActive: true,
  },
};

export const LongMessage: Story = {
  args: {
    id: '4',
    username: 'Bob Wilson',
    lastMessage:
      'This is a very long message that should be truncated with ellipsis to prevent the card from getting too wide',
    timestamp: new Date(Date.now() - 1800000),
  },
};

export const ManyUnread: Story = {
  args: {
    id: '5',
    username: 'Carol Davis',
    lastMessage: 'Multiple messages here',
    timestamp: new Date(),
    unreadCount: 12,
  },
};
