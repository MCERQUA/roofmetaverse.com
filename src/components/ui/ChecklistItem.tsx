import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChecklistItemProps {
  number: number;
  title: string;
  description: string;
  className?: string;
}

export function ChecklistItem({ number, title, description, className }: ChecklistItemProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl bg-card border border-border p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md cursor-default",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-heading font-semibold text-sm">
          {number}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-heading text-lg font-semibold text-foreground">{title}</h3>
            <CheckCircle2 className="h-4 w-4 text-verdigris shrink-0" />
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
      </div>
    </div>
  );
}
