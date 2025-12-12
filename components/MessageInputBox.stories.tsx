import type { Meta, StoryObj } from '@storybook/react';
import { MessageInputBox } from './MessageInputBox';

const meta = {
  title: 'Components/MessageInputBox',
  component: MessageInputBox,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof MessageInputBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onSend: (message) => alert(`Sent: ${message}`),
    placeholder: 'Type a message...',
  },
};

export const WithFileUpload: Story = {
  args: {
    onSend: (message) => alert(`Sent: ${message}`),
    onFileSelect: (file) => alert(`File selected: ${file.name}`),
    placeholder: 'Type a message or attach a file...',
  },
};

export const Disabled: Story = {
  args: {
    onSend: () => {},
    disabled: true,
    placeholder: 'You cannot send messages',
  },
};

export const CustomPlaceholder: Story = {
  args: {
    onSend: (message) => alert(`Sent: ${message}`),
    placeholder: 'Say something nice...',
  },
};
