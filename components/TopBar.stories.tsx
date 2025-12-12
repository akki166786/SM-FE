import type { Meta, StoryObj } from '@storybook/react';
import { TopBar } from './TopBar';

const meta = {
  title: 'Components/TopBar',
  component: TopBar,
  tags: ['autodocs'],
  argTypes: {
    userStatus: {
      control: 'select',
      options: ['online', 'offline', 'idle'],
    },
  },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'John Doe',
  },
};

export const WithSubtitle: Story = {
  args: {
    title: 'Jane Smith',
    subtitle: 'Online',
    userStatus: 'online',
  },
};

export const WithBackButton: Story = {
  args: {
    title: 'Chat with Alice',
    subtitle: 'Typing...',
    onBackClick: () => alert('Back clicked'),
  },
};

export const WithRightAction: Story = {
  args: {
    title: 'Conversation',
    subtitle: 'Active now',
    userStatus: 'online',
    rightAction: {
      label: 'Options',
      onClick: () => alert('Options clicked'),
    },
  },
};

export const Offline: Story = {
  args: {
    title: 'Bob Wilson',
    subtitle: 'Offline',
    userStatus: 'offline',
  },
};

export const Idle: Story = {
  args: {
    title: 'Carol Davis',
    subtitle: 'Away',
    userStatus: 'idle',
  },
};
