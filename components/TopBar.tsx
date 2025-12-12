interface TopBarProps {
  title?: string;
  subtitle?: string;
  onBackClick?: () => void;
  rightAction?: {
    label: string;
    onClick: () => void;
  };
  userStatus?: 'online' | 'offline' | 'idle';
}

export function TopBar({
  title,
  subtitle,
  onBackClick,
  rightAction,
  userStatus,
}: TopBarProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        <div className="flex items-center gap-3">
          {onBackClick && (
            <button
              onClick={onBackClick}
              className="text-primary-600 hover:text-primary-700 text-xl"
            >
              ←
            </button>
          )}

          <div>
            {title && <h1 className="font-semibold text-gray-900">{title}</h1>}
            {subtitle && (
              <p className="text-sm text-gray-600 flex items-center gap-1">
                {userStatus === 'online' && (
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                )}
                {userStatus === 'idle' && (
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                )}
                {userStatus === 'offline' && (
                  <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                )}
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {rightAction && (
          <button
            onClick={rightAction.onClick}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            {rightAction.label}
          </button>
        )}
      </div>
    </div>
  );
}
