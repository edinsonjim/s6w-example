import type { PhotoStatusFilter } from '../../types/photo';

const photoFilterTabs: Record<PhotoStatusFilter, string> = {
    all: 'All',
    processing: 'Processing',
    ready: 'Ready',
};

const activeTabStyles = 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900';
const inactiveTabStyles =
    'bg-white text-zinc-600 hover:text-zinc-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100';

interface PhotoFilterTabsProps {
    activeFilter: PhotoStatusFilter;
    onFilterChange: (filter: PhotoStatusFilter) => void;
}

export function PhotoFilterTabs({ activeFilter, onFilterChange }: PhotoFilterTabsProps) {
    return (
        <div className="flex gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
            {(Object.keys(photoFilterTabs) as PhotoStatusFilter[]).map((photoFilter) => {
                const isActiveTab = photoFilter === activeFilter;

                return (
                    <button
                        key={photoFilter}
                        type="button"
                        onClick={() => onFilterChange(photoFilter)}
                        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                            isActiveTab ? activeTabStyles : inactiveTabStyles
                        }`}
                    >
                        {photoFilterTabs[photoFilter]}
                    </button>
                );
            })}
        </div>
    );
}
