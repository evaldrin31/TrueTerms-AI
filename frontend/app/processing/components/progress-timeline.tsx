import { ProcessingStepComponent } from "./processing-step";
import type { ProcessingStep } from "@/data/processingSteps";

interface ProgressTimelineProps {
  steps: ProcessingStep[];
}

export function ProgressTimeline({ steps }: ProgressTimelineProps) {
  return (
    <div
      className="space-y-0"
      role="list"
      aria-label="Processing steps"
    >
      {steps.map((step, index) => (
        <div key={step.id} role="listitem">
          <ProcessingStepComponent
            id={step.id}
            title={step.title}
            description={step.description}
            icon={step.icon}
            status={step.status}
            isLast={index === steps.length - 1}
          />
        </div>
      ))}
    </div>
  );
}
