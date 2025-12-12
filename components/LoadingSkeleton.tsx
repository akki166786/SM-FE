interface LoadingSkeletonProps {
  count?: number;
  type?: 'conversation' | 'message' | 'text' | 'circular';
  height?: number;
}

export function LoadingSkeleton({
  count = 1,
  type = 'text',
  height = 20,
}: LoadingSkeletonProps) {
  const skeletons = Array.from({ length: count });

  if (type === 'conversation') {
    return (
      <div className="space-y-3">
        {skeletons.map((_, idx) => (
          <div key={idx} className="p-4 border-b animate-pulse">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gray-200"></div>
              <div className="flex-grow">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'message') {
    return (
      <div className="space-y-4">
        {skeletons.map((_, idx) => (
          <div
            key={idx}
            className={`flex ${idx % 2 === 0 ? 'justify-end' : 'justify-start'} animate-pulse`}
          >
            <div
              className={`h-12 ${
                idx % 2 === 0 ? 'w-1/3' : 'w-1/2'
              } bg-gray-200 rounded-3xl`}
            ></div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'circular') {
    return (
      <div className="flex gap-3 animate-pulse">
        {skeletons.map((_, idx) => (
          <div
            key={idx}
            className="w-12 h-12 rounded-full bg-gray-200 flex-shrink-0"
          ></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2 animate-pulse">
      {skeletons.map((_, idx) => (
        <div
          key={idx}
          className="h-4 bg-gray-200 rounded"
          style={{ height: `${height}px` }}
        ></div>
      ))}
    </div>
  );
}
