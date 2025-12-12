import { useState } from 'react';
import { Button } from './Button';

interface MessageInputBoxProps {
  onSend: (message: string) => void;
  onFileSelect?: (file: File) => void;
  disabled?: boolean;
  placeholder?: string;
}

export function MessageInputBox({
  onSend,
  onFileSelect,
  disabled = false,
  placeholder = 'Type a message...',
}: MessageInputBoxProps) {
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect?.(file);
    }
  };

  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <div className="flex items-end gap-3 max-w-4xl mx-auto">
        <input
          type="file"
          id="file-input"
          onChange={handleFileChange}
          className="hidden"
          disabled={disabled}
        />

        {onFileSelect && (
          <label htmlFor="file-input" className="cursor-pointer">
            <button
              type="button"
              className="text-primary-600 hover:text-primary-700 text-2xl disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={disabled}
              title="Attach file"
            >
              📎
            </button>
          </label>
        )}

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className="flex-grow px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          style={{
            maxHeight: '120px',
            minHeight: '40px',
          }}
        />

        <Button
          onClick={handleSend}
          disabled={disabled || !message.trim()}
          size="md"
          title="Send message"
        >
          Send
        </Button>
      </div>
    </div>
  );
}
