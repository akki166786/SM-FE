import type { Meta, StoryObj } from '@storybook/react';
import { FileUploader } from './FileUploader';

const meta = {
  title: 'Components/FileUploader',
  component: FileUploader,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof FileUploader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onFileSelect: (file) => alert(`File selected: ${file.name}`),
  },
};

export const ImageOnly: Story = {
  args: {
    onFileSelect: (file) => alert(`Image selected: ${file.name}`),
    accept: 'image/*',
  },
};

export const WithMaxSize: Story = {
  args: {
    onFileSelect: (file) => alert(`File selected: ${file.name}`),
    maxSize: 5 * 1024 * 1024,
  },
};

export const Disabled: Story = {
  args: {
    onFileSelect: () => {},
    disabled: true,
  },
};

export const CustomContent: Story = {
  args: {
    onFileSelect: (file) => alert(`File selected: ${file.name}`),
    children: (
      <div>
        <p className="font-bold text-lg">Upload your document</p>
        <p className="text-gray-600">PDF, DOC, DOCX files only</p>
      </div>
    ),
  },
};
