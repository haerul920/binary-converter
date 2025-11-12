import { cn } from '@/lib/utils';

interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'current' | 'locked';
  lessons: number;
  completedLessons?: number;
}

interface RoadmapTimelineProps {
  items: RoadmapItem[];
  onItemClick?: (id: string) => void;
}

export default function RoadmapTimeline({
  items,
  onItemClick,
}: RoadmapTimelineProps) {
  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-6 top-0 h-full w-0.5 bg-gray-200 dark:bg-gray-800" />

      {/* Items */}
      <div className="space-y-6">
        {items.map((item, index) => {
          const isCompleted = item.status === 'completed';
          const isCurrent = item.status === 'current';
          const isLocked = item.status === 'locked';

          return (
            <div key={item.id} className="relative flex items-start">
              {/* Timeline Dot */}
              <div className="relative z-10 mr-6 flex h-12 w-12 flex-shrink-0 items-center justify-center">
                <div
                  className={cn(
                    'flex h-12 w-12 items-center justify-center rounded-full border-4 transition-all',
                    isCompleted &&
                      'border-green-500 bg-green-500 dark:border-green-600 dark:bg-green-600',
                    isCurrent &&
                      'border-primary-500 bg-primary-500 dark:border-primary-600 dark:bg-primary-600',
                    isLocked &&
                      'border-gray-300 bg-gray-300 dark:border-gray-700 dark:bg-gray-700'
                  )}
                >
                  {isCompleted && (
                    <svg
                      className="h-6 w-6 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  {isCurrent && (
                    <div className="h-3 w-3 animate-pulse rounded-full bg-white" />
                  )}
                  {isLocked && (
                    <svg
                      className="h-5 w-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              </div>

              {/* Content */}
              <button
                onClick={() => !isLocked && onItemClick?.(item.id)}
                disabled={isLocked}
                className={cn(
                  'flex-1 rounded-xl border p-6 text-left transition-all',
                  isLocked
                    ? 'cursor-not-allowed border-gray-200 bg-gray-50 opacity-60 dark:border-gray-800 dark:bg-gray-900/50'
                    : 'border-gray-200 bg-white hover:shadow-md dark:border-gray-800 dark:bg-gray-900'
                )}
              >
                <div className="mb-2 flex items-start justify-between">
                  <h3
                    className={cn(
                      'text-lg font-semibold',
                      isLocked
                        ? 'text-gray-500 dark:text-gray-600'
                        : 'text-gray-900 dark:text-white'
                    )}
                  >
                    {item.title}
                  </h3>
                  {isCurrent && (
                    <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                      Sedang Belajar
                    </span>
                  )}
                </div>

                <p
                  className={cn(
                    'mb-4 text-sm',
                    isLocked
                      ? 'text-gray-400 dark:text-gray-600'
                      : 'text-gray-600 dark:text-gray-400'
                  )}
                >
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      'text-sm',
                      isLocked
                        ? 'text-gray-400 dark:text-gray-600'
                        : 'text-gray-600 dark:text-gray-400'
                    )}
                  >
                    {item.lessons} pelajaran
                  </span>

                  {item.completedLessons !== undefined && (
                    <div className="flex items-center">
                      <div className="mr-2 h-2 w-24 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
                        <div
                          className="h-full rounded-full bg-gradient-blue"
                          style={{
                            width: `${(item.completedLessons / item.lessons) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs font-medium text-primary-600 dark:text-primary-400">
                        {item.completedLessons}/{item.lessons}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
