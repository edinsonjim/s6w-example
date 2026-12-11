import { PhotoCard } from './PhotoCard';
import type { Photo } from '../../types/photo';

export function PhotoGallery({ photos }: { photos: Photo[] }) {
    if (photos.length === 0) {
        return (
            <p className="py-16 text-center text-sm text-zinc-400 dark:text-zinc-500">
                No photos yet. Upload the first one.
            </p>
        );
    }

    return (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} />
            ))}
        </ul>
    );
}
