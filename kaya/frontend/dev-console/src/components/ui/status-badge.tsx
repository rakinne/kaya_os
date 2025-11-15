import { cn } from "@/lib/utils";

type StatusType = 
  | "PENDING" 
  | "REQUIRES_ACTION" 
  | "APPROVED" 
  | "SUCCESS" 
  | "DECLINED" 
  | "FAILED" 
  | "IN_REVIEW" 
  | "KYC_PENDING"
  | string;

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const getStatusStyles = (status: string) => {
    const upperStatus = status.toUpperCase();
    
    if (upperStatus.includes("APPROVED") || upperStatus.includes("SUCCESS")) {
      return "bg-[#052E16] text-success";
    }
    
    if (upperStatus.includes("DECLINED") || upperStatus.includes("FAILED")) {
      return "bg-[#450A0A] text-danger";
    }
    
    if (upperStatus.includes("REVIEW") || upperStatus.includes("KYC_PENDING")) {
      return "bg-tag-bg text-warning";
    }
    
    return "bg-tag-bg text-text-secondary";
  };

  return (
    <span className={cn(
      "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium",
      getStatusStyles(status),
      className
    )}>
      {status}
    </span>
  );
};
