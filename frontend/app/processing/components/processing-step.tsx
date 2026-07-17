import { cn } from "@/lib/utils";
import { CheckCircle, Loader2, Circle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ProcessingStepProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: "pending" | "current" | "completed";
  isLast?: boolean;
}

export function ProcessingStepComponent({
  title,
  description,
  icon: Icon,
  status,
  isLast,
}: ProcessingStepProps) {
  return (
    <div
      className={cn(
        "relative flex gap-4 transition-all duration-500",
        status === "completed" && "opacity-70",
        status === "pending" && "opacity-50"
      )}
    >
      {!isLast && (
        <div
          className={cn(
            "absolute left-5 top-10 w-0.5 h-[calc(100%-1.5rem)] transition-colors duration-500",
            status === "completed" ? "bg-status-green" : "bg-border-subtle"
          )}
          aria-hidden="true"
        />
      )}

      <div className="relative flex-shrink-0">
        <div
          className={cn(
            "h-10 w-10 rounded-full flex items-center justify-center transition-all duration-500",
            status === "completed" && "bg-status-green/10",
            status === "current" && "bg-primary/10 ring-2 ring-primary ring-offset-2",
            status === "pending" && "bg-border-subtle"
          )}
        >
          {status === "completed" ? (
            <CheckCircle className="h-5 w-5 text-status-green" />
          ) : status === "current" ? (
            <Loader2 className="h-5 w-5 text-primary animate-spin" />
          ) : (
            <Circle className="h-5 w-5 text-text-muted" />
          )}
        </div>
      </div>

      <div className="flex-1 pb-8">
        <div className="flex items-center gap-2">
          <Icon
            className={cn(
              "h-4 w-4 transition-colors duration-300",
              status === "completed" && "text-status-green",
              status === "current" && "text-primary",
              status === "pending" && "text-text-muted"
            )}
          />
          <h3
            className={cn(
              "font-medium transition-colors duration-300",
              status === "completed" && "text-text-secondary",
              status === "current" && "text-text-primary",
              status === "pending" && "text-text-muted"
            )}
          >
            {title}
          </h3>
        </div>
        <p
          className={cn(
            "text-sm mt-1 transition-colors duration-300",
            status === "completed" && "text-text-tertiary",
            status === "current" && "text-text-secondary",
            status === "pending" && "text-text-muted"
          )}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
