import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface JsonBlockProps {
  data: any;
  title?: string;
  defaultOpen?: boolean;
}

export const JsonBlock = ({ data, title = "Raw response JSON", defaultOpen = false }: JsonBlockProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="border border-border-subtle rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-surface-alt hover:bg-muted/50 transition-colors"
      >
        <span className="text-sm font-medium text-text-secondary">{title}</span>
        {isOpen ? (
          <ChevronDown className="w-4 h-4 text-text-muted" />
        ) : (
          <ChevronRight className="w-4 h-4 text-text-muted" />
        )}
      </button>
      
      {isOpen && (
        <div className="bg-input-bg border-t border-border-subtle p-4 overflow-x-auto">
          <pre className="text-xs font-mono text-text-secondary">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
