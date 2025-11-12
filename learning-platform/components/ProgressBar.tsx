import { cn } from '@/lib/utils';

interface ProgressBarProps {
  progress: number;
  label?: string;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

export default function ProgressBar({
  progress,
  label,
  showPercentage = true,
  size = 'md',
  className,
}: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="mb-1 flex items-center justify-between text-xs">
          {label && (
            <span className="text-gray-600 dark:text-gray-400">{label}</span>
          )}
          {showPercentage && (
            <span className="font-medium text-primary-600 dark:text-primary-400">
              {Math.round(clampedProgress)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          'overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800',
          sizeClasses[size]
        )}
      >
        <div
          className="h-full rounded-full bg-gradient-blue transition-all duration-500"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}
