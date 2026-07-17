// Action Plan Card component
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/card";
import { ListCheck } from "lucide-react";

interface ActionPlanCardProps {
  actions: string[];
}

export function ActionPlanCard({ actions }: ActionPlanCardProps) {
  return (
    <Card variant="default" className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <ListCheck className="h-5 w-5 text-accent" />
          <CardTitle>Action Plan</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ol className="list-decimal list-inside space-y-2 text-sm text-text-secondary">
          {actions.map((action, i) => (
            <li key={i}>{action}</li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
