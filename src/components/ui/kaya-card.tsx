import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface KayaCardProps {
  children: ReactNode;
  className?: string;
}

interface KayaCardHeaderProps {
  title: string;
  caption?: string;
}

export const KayaCard = ({ children, className }: KayaCardProps) => {
  return (
    <div className={cn(
      "bg-surface border border-border-subtle rounded-xl p-6",
      className
    )}>
      {children}
    </div>
  );
};

export const KayaCardHeader = ({ title, caption }: KayaCardHeaderProps) => {
  return (
    <div className="mb-6">
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      {caption && (
        <p className="text-xs text-text-muted mt-1">{caption}</p>
      )}
    </div>
  );
};
