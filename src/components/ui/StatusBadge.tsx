"use client";

import { cn } from "@/lib/utils";
import type { ActionStatus, RiskLevel } from "@/types";
import {
  CircleCheck,
  Clock,
  Ban,
  Eye,
  CircleDot,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
} from "lucide-react";

const statusConfig: Record<
  ActionStatus | "overdue",
  { label: string; className: string; Icon: React.ElementType }
> = {
  "not-started": {
    label: "شروع نشده",
    className: "bg-surface-100 text-surface-700 dark:bg-surface-700 dark:text-surface-200",
    Icon: CircleDot,
  },
  "in-progress": {
    label: "در حال انجام",
    className: "bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
    Icon: Clock,
  },
  blocked: {
    label: "مسدود",
    className: "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300",
    Icon: Ban,
  },
  "in-review": {
    label: "در حال بررسی",
    className: "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    Icon: Eye,
  },
  done: {
    label: "انجام شده",
    className: "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300",
    Icon: CircleCheck,
  },
  overdue: {
    label: "عقب‌افتاده",
    className: "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300 ring-1 ring-red-200 dark:ring-red-800",
    Icon: AlertTriangle,
  },
};

export function StatusBadge({
  status,
  className,
}: {
  status: ActionStatus | "overdue";
  className?: string;
}) {
  const config = statusConfig[status];
  const { Icon } = config;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}

const riskConfig: Record<
  RiskLevel,
  { label: string; className: string; Icon: React.ElementType }
> = {
  critical: {
    label: "بحرانی",
    className: "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300",
    Icon: AlertCircle,
  },
  high: {
    label: "بالا",
    className: "bg-amber-50 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    Icon: AlertTriangle,
  },
  medium: {
    label: "متوسط",
    className: "bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300",
    Icon: Info,
  },
  low: {
    label: "پایین",
    className: "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300",
    Icon: CheckCircle2,
  },
};

export function RiskBadge({
  risk,
  className,
}: {
  risk: RiskLevel;
  className?: string;
}) {
  const config = riskConfig[risk];
  const { Icon } = config;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}
