import { useEffect } from 'react';

import { PhotoCloseIcon } from './PhotoIcons';
import { PhotoStatusBadge } from './PhotoStatusBadge';
import type { Photo } from '../../types/photo';

interface PhotoPreviewModalProps {
    photo: Photo | null;
    onClose: () => void;
}

export function PhotoPreviewModal({ photo, onClose }: PhotoPreviewModalProps) {
    useEffect(() => {
        if (!photo) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [photo, onClose]);

    if (!photo) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <figure
                className="max-w-4xl rounded-xl bg-white p-4 shadow-xl dark:bg-zinc-900"
                onClick={(event) => event.stopPropagation()}
            >
                <img
                    src={`/storage/${photo.originalPath}`}
                    alt={photo.originalName}
                    className="max-h-[75vh] w-auto rounded-lg"
                />
                <figcaption className="mt-3 flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                        <h2 title={photo.originalName} className="truncate text-sm font-medium">
                            {photo.originalName}
                        </h2>
                        <PhotoStatusBadge status={photo.status} />
                        {photo.errorMessage && <p className="text-xs text-red-500">{photo.errorMessage}</p>}
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        title="Close preview"
                        className="rounded-md p-1 text-zinc-400 transition-colors hover:text-zinc-700 dark:hover:text-zinc-200"
                    >
                        <PhotoCloseIcon className="h-5 w-5" />
                    </button>
                </figcaption>
            </figure>
        </div>
    );
}
