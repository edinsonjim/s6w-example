import { PhotoPlaceholderIcon } from './PhotoIcons';
import type { Photo } from '../../types/photo';

export function PhotoThumbnail({ photo }: { photo: Photo }) {
    if (!photo.thumbnailPath) {
        return (
            <div className="flex h-full w-full items-center justify-center text-zinc-300 dark:text-zinc-600">
                <PhotoPlaceholderIcon className="h-10 w-10" />
            </div>
        );
    }

    return (
        <img
            src={`/storage/${photo.thumbnailPath}`}
            alt={photo.originalName}
            className="h-full w-full animate-thumbnail-ready object-cover transition-transform duration-200 group-hover:scale-105"
        />
    );
}
