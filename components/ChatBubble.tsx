import clsx from 'clsx';
import Image from 'next/image';

interface ChatBubbleProps {
  message: string;
  isOutgoing: boolean;
  timestamp?: Date;
  senderName?: string;
  messageType?: 'text' | 'image' | 'video' | 'gif' | 'document' | 'location';
  mediaUrl?: string;
  isRead?: boolean;
}

export function ChatBubble({
  message,
  isOutgoing,
  timestamp,
  senderName,
  messageType = 'text',
  mediaUrl,
  isRead = false,
}: ChatBubbleProps) {
  const formatTime = (date?: Date) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMedia = () => {
    if (!mediaUrl) return null;

    if (messageType === 'image') {
      return (
        <Image
          src={mediaUrl}
          alt="Message image"
          width={200}
          height={200}
          className="rounded-lg max-w-xs"
        />
      );
    }

    if (messageType === 'video') {
      return (
        <video controls width={200} className="rounded-lg max-w-xs">
          <source src={mediaUrl} type="video/mp4" />
        </video>
      );
    }

    if (messageType === 'document') {
      return (
        <a
          href={mediaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gray-100 p-3 rounded-lg"
        >
          <span>📄</span>
          <span>Download Document</span>
        </a>
      );
    }

    return null;
  };

  return (
    <div
      className={clsx('flex mb-4', {
        'justify-end': isOutgoing,
        'justify-start': !isOutgoing,
      })}
    >
      <div
        className={clsx('max-w-xs lg:max-w-md', {
          'bg-primary-600 text-white rounded-3xl rounded-br-none px-4 py-2':
            isOutgoing,
          'bg-gray-200 text-gray-900 rounded-3xl rounded-bl-none px-4 py-2':
            !isOutgoing,
        })}
      >
        {!isOutgoing && senderName && (
          <p className="text-xs font-semibold mb-1">{senderName}</p>
        )}

        {renderMedia()}

        {messageType === 'text' && <p className="break-words">{message}</p>}

        <div
          className={clsx('text-xs mt-1 flex items-center gap-1', {
            'text-gray-100': isOutgoing,
            'text-gray-600': !isOutgoing,
          })}
        >
          <span>{formatTime(timestamp)}</span>
          {isOutgoing && (
            <span className="ml-1">{isRead ? '✓✓' : '✓'}</span>
          )}
        </div>
      </div>
    </div>
  );
}
