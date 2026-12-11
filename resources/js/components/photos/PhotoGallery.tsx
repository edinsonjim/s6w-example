import { PhotoCard } from './PhotoCard';
import type { Photo } from '../../types/photo';

interface PhotoGalleryProps {
    photos: Photo[];
    emptyMessage: string;
    onDelete: (photo: Photo) => void;
    onPreview: (photo: Photo) => void;
}

export function PhotoGallery({ photos, emptyMessage, onDelete, onPreview }: PhotoGalleryProps) {
    if (photos.length === 0) {
        return <p className="py-16 text-center text-sm text-zinc-400 dark:text-zinc-500">{emptyMessage}</p>;
    }

    return (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo) => (
                <PhotoCard key={photo.id} photo={photo} onDelete={onDelete} onPreview={onPreview} />
            ))}
        </ul>
    );
}
