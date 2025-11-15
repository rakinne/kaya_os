import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  helper?: string;
  error?: string;
  children: ReactNode;
  required?: boolean;
}

export const FormField = ({ label, helper, error, children, required }: FormFieldProps) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-secondary">
        {label}
        {required && <span className="text-danger ml-1">*</span>}
      </label>
      {helper && !error && (
        <p className="text-xs text-text-muted">{helper}</p>
      )}
      {children}
      {error && (
        <p className="text-xs text-danger">{error}</p>
      )}
    </div>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = ({ error, className, ...props }: InputProps) => {
  return (
    <input
      className={cn(
        "w-full px-3 py-2 bg-input-bg border rounded-lg",
        "text-sm text-foreground placeholder:text-text-muted",
        "focus:outline-none focus:ring-2 focus:ring-accent/50",
        "transition-colors",
        error
          ? "border-danger focus:border-danger"
          : "border-input-border focus:border-input-border-focus",
        className
      )}
      {...props}
    />
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const Select = ({ error, className, children, ...props }: SelectProps) => {
  return (
    <select
      className={cn(
        "w-full px-3 py-2 bg-input-bg border rounded-lg",
        "text-sm text-foreground",
        "focus:outline-none focus:ring-2 focus:ring-accent/50",
        "transition-colors",
        error
          ? "border-danger focus:border-danger"
          : "border-input-border focus:border-input-border-focus",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
};
