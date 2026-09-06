import { Loader2 } from "lucide-react";

export const Spinner = ({ size = 20, className = "" }) => (
  <Loader2 size={size} className={`animate-spin ${className}`} />
);

export const CardSkeleton = () => (
  <div className="card p-6">
    <div className="skeleton h-5 w-2/3 mb-4" />
    <div className="skeleton h-3 w-full mb-2" />
    <div className="skeleton h-3 w-5/6 mb-2" />
    <div className="skeleton h-3 w-1/2" />
  </div>
);

export const FullPageLoader = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <Spinner size={32} className="text-brand-600" />
  </div>
);

export const EmptyState = ({ title = "Nothing here yet", subtitle = "" }) => (
  <div className="text-center py-16 text-slate-500 dark:text-slate-400">
    <p className="font-medium">{title}</p>
    {subtitle && <p className="text-sm mt-1">{subtitle}</p>}
  </div>
);
