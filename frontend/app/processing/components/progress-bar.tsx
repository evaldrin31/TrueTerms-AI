import { cn } from "@/lib/utils";

interface ProgressBarProps {
  progress: number;
  className?: string;
  showPercentage?: boolean;
}

export function ProgressBar({
  progress,
  className,
  showPercentage = true,
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between mb-2">
        {showPercentage && (
          <>
            <span className="text-sm font-medium text-text-primary">
              Processing
            </span>
            <span className="text-sm font-semibold text-primary">
              {Math.round(clampedProgress)}%
            </span>
          </>
        )}
      </div>
      <div
        className="h-2 bg-border-subtle rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(clampedProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Processing progress"
      >
        <div
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out rounded-full"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
    </div>
  );
}
