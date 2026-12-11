import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

import { PhotoFilterTabs } from '../../components/photos/PhotoFilterTabs';
import { PhotoGallery } from '../../components/photos/PhotoGallery';
import { PhotoPreviewModal } from '../../components/photos/PhotoPreviewModal';
import { UploadErrorList } from '../../components/photos/UploadErrorList';
import { UploadProgressBar } from '../../components/photos/UploadProgressBar';
import { PhotoUploadZone } from '../../components/photos/PhotoUploadZone';
import type { Photo, PhotoStatus, PhotoStatusFilter } from '../../types/photo';

const acceptedPhotoTypes = ['image/jpeg', 'image/png', 'image/webp'];

const photoStatusFilterIncludes: Record<PhotoStatusFilter, PhotoStatus[]> = {
    all: ['pending', 'processing', 'ready', 'failed'],
    processing: ['pending', 'processing'],
    ready: ['ready'],
};

const noPhotosMessage = 'No photos yet. Upload the first one.';
const noMatchingPhotosMessage = 'No photos match this filter.';

interface Props {
    photos: Photo[];
}

export default function PhotosIndex({ photos }: Props) {
    const [activeFilter, setActiveFilter] = useState<PhotoStatusFilter>('all');
    const [previewedPhoto, setPreviewedPhoto] = useState<Photo | null>(null);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const [uploadErrors, setUploadErrors] = useState<string[]>([]);

    const isUploading = uploadProgress !== null;

    const visiblePhotos = photos.filter((photo) => photoStatusFilterIncludes[activeFilter].includes(photo.status));

    const isGalleryEmpty = photos.length === 0;
    const galleryEmptyMessage = isGalleryEmpty ? noPhotosMessage : noMatchingPhotosMessage;

    const uploadPhotos = (selectedFiles: File[]) => {
        if (selectedFiles.length === 0 || isUploading) return;

        setUploadErrors([]);
        setUploadProgress(0);

        router.post(
            '/photos',
            { photos: selectedFiles },
            {
                preserveScroll: true,
                onProgress: (progress) => setUploadProgress(progress?.percentage ?? 0),
                onSuccess: () => setUploadProgress(null),
                onError: (errors) => {
                    setUploadProgress(null);
                    setUploadErrors(Object.values(errors));
                },
            },
        );
    };

    const deletePhoto = (photo: Photo) => {
        router.delete(`/photos/${photo.id}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="S6W" />

            <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
                <main className="mx-auto max-w-5xl px-6 py-10">
                    <header>
                        <h1 className="text-2xl font-semibold tracking-tight">S6W</h1>
                        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            Upload images (JPG, PNG or WebP) and they will be processed in the background.
                        </p>
                    </header>

                    <section className="mt-6">
                        <PhotoUploadZone
                            acceptedTypes={acceptedPhotoTypes}
                            isUploading={isUploading}
                            onFilesSelected={uploadPhotos}
                        />
                        <UploadProgressBar progress={uploadProgress} />
                        <UploadErrorList errors={uploadErrors} />
                    </section>

                    <section className="mt-10">
                        <div className="mb-4">
                            <PhotoFilterTabs activeFilter={activeFilter} onFilterChange={setActiveFilter} />
                        </div>
                        <PhotoGallery
                            photos={visiblePhotos}
                            emptyMessage={galleryEmptyMessage}
                            onDelete={deletePhoto}
                            onPreview={setPreviewedPhoto}
                        />
                    </section>
                </main>

                <PhotoPreviewModal photo={previewedPhoto} onClose={() => setPreviewedPhoto(null)} />
            </div>
        </>
    );
}
