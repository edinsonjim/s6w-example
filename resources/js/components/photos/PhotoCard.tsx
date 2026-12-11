import { PhotoDeleteButton } from './PhotoDeleteButton';
import { PhotoStatusBadge } from './PhotoStatusBadge';
import { PhotoThumbnail } from './PhotoThumbnail';
import type { Photo } from '../../types/photo';

interface PhotoCardProps {
    photo: Photo;
    onDelete: (photo: Photo) => void;
    onPreview: (photo: Photo) => void;
}

export function PhotoCard({ photo, onDelete, onPreview }: PhotoCardProps) {
    return (
        <li className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <button
                type="button"
                onClick={() => onPreview(photo)}
                title="View original"
                className="block w-full cursor-zoom-in"
            >
                <div className="aspect-square w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                    <PhotoThumbnail photo={photo} />
                </div>
            </button>
            <div className="space-y-2 p-3">
                <h2 title={photo.originalName} className="truncate text-sm font-medium">
                    {photo.originalName}
                </h2>
                <div className="flex items-center justify-between">
                    <PhotoStatusBadge status={photo.status} />
                    <PhotoDeleteButton onConfirm={() => onDelete(photo)} />
                </div>
            </div>
        </li>
    );
}
