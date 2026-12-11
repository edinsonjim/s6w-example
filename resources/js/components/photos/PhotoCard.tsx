import { PhotoPlaceholderIcon } from './PhotoIcons';
import { PhotoStatusBadge } from './PhotoStatusBadge';
import type { Photo } from '../../types/photo';

export function PhotoCard({ photo }: { photo: Photo }) {
    return (
        <li className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="aspect-square w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                {photo.thumbnailPath ? (
                    <img
                        src={`/storage/${photo.thumbnailPath}`}
                        alt={photo.originalName}
                        className="h-full w-full animate-thumbnail-ready object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-300 dark:text-zinc-600">
                        <PhotoPlaceholderIcon className="h-10 w-10" />
                    </div>
                )}
            </div>
            <div className="space-y-2 p-3">
                <h2 title={photo.originalName} className="truncate text-sm font-medium">
                    {photo.originalName}
                </h2>
                <PhotoStatusBadge status={photo.status} />
            </div>
        </li>
    );
}
