import { useState } from 'react';

import { PhotoTrashIcon } from './PhotoIcons';

export function PhotoDeleteButton({ onConfirm }: { onConfirm: () => void }) {
    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

    if (isConfirmingDelete) {
        return (
            <div className="flex items-center gap-1">
                <button
                    type="button"
                    onClick={onConfirm}
                    className="rounded-md bg-red-600 px-2 py-1 text-xs font-medium text-white transition-colors hover:bg-red-700"
                >
                    Delete
                </button>
                <button
                    type="button"
                    onClick={() => setIsConfirmingDelete(false)}
                    className="rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
                >
                    Cancel
                </button>
            </div>
        );
    }

    return (
        <button
            type="button"
            title="Delete photo"
            onClick={() => setIsConfirmingDelete(true)}
            className="rounded-md p-1 text-zinc-400 transition-colors hover:text-red-500 dark:text-zinc-500 dark:hover:text-red-400"
        >
            <PhotoTrashIcon className="h-4 w-4" />
        </button>
    );
}
