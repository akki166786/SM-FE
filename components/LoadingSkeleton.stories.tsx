import type { Meta, StoryObj } from '@storybook/react';
import { LoadingSkeleton } from './LoadingSkeleton';

const meta = {
  title: 'Components/LoadingSkeleton',
  component: LoadingSkeleton,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'conversation', 'message', 'circular'],
    },
  },
} satisfies Meta<typeof LoadingSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextSkeletons: Story = {
  args: {
    type: 'text',
    count: 3,
  },
};

export const ConversationSkeletons: Story = {
  args: {
    type: 'conversation',
    count: 4,
  },
};

export const MessageSkeletons: Story = {
  args: {
    type: 'message',
    count: 5,
  },
};

export const CircularSkeletons: Story = {
  args: {
    type: 'circular',
    count: 5,
  },
};

export const SingleText: Story = {
  args: {
    type: 'text',
    count: 1,
  },
};

export const CustomHeight: Story = {
  args: {
    type: 'text',
    count: 3,
    height: 30,
  },
};
