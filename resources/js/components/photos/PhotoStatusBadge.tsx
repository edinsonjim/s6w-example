import type { PhotoStatus } from '../../types/photo';

const photoStatusLabels: Record<PhotoStatus, string> = {
    pending: 'Pending',
    processing: 'Processing',
    ready: 'Ready',
    failed: 'Failed',
};

const photoStatusBadgeStyles: Record<PhotoStatus, string> = {
    pending:
        'bg-amber-100 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-400 dark:ring-amber-400/20',
    processing:
        'bg-blue-100 text-blue-700 ring-blue-600/20 dark:bg-blue-400/10 dark:text-blue-400 dark:ring-blue-400/20',
    ready: 'bg-emerald-100 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-emerald-400/20',
    failed: 'bg-red-100 text-red-700 ring-red-600/20 dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/20',
};

export function PhotoStatusBadge({ status }: { status: PhotoStatus }) {
    return (
        <span
            className={`inline-flex animate-pulse rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${photoStatusBadgeStyles[status]}`}
        >
            {photoStatusLabels[status]}
        </span>
    );
}
