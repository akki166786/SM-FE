import clsx from 'clsx';

interface ConversationCardProps {
  id: string;
  username: string;
  lastMessage?: string;
  timestamp?: Date;
  unreadCount?: number;
  isActive?: boolean;
  onClick?: (id: string) => void;
  avatar?: string;
}

export function ConversationCard({
  id,
  username,
  lastMessage,
  timestamp,
  unreadCount = 0,
  isActive = false,
  onClick,
  avatar,
}: ConversationCardProps) {
  const formatTime = (date?: Date) => {
    if (!date) return '';
    const now = new Date();
    const msgDate = new Date(date);
    const diffMs = now.getTime() - msgDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'now';
    if (diffMins < 60) return `${diffMins}m`;
    if (diffHours < 24) return `${diffHours}h`;
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 7) return `${diffDays}d`;
    return msgDate.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      onClick={() => onClick?.(id)}
      className={clsx(
        'p-4 border-b cursor-pointer transition-colors hover:bg-gray-50',
        { 'bg-primary-50 border-primary-300': isActive }
      )}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold flex-shrink-0">
          {avatar || username.charAt(0).toUpperCase()}
        </div>

        <div className="flex-grow min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-gray-900 truncate">
              {username}
            </h3>
            {timestamp && (
              <span className="text-xs text-gray-500 ml-2 flex-shrink-0">
                {formatTime(timestamp)}
              </span>
            )}
          </div>

          {lastMessage && (
            <p className="text-sm text-gray-600 truncate mt-1">
              {lastMessage}
            </p>
          )}
        </div>

        {unreadCount > 0 && (
          <div className="bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
            {unreadCount > 9 ? '9+' : unreadCount}
          </div>
        )}
      </div>
    </div>
  );
}
