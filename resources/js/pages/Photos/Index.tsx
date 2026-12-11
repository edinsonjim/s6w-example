import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

import { UploadErrorList } from '../../components/photos/UploadErrorList';
import { UploadProgressBar } from '../../components/photos/UploadProgressBar';
import { PhotoGallery } from '../../components/photos/PhotoGallery';
import { PhotoUploadZone } from '../../components/photos/PhotoUploadZone';
import type { Photo } from '../../types/photo';

const acceptedPhotoTypes = ['image/jpeg', 'image/png', 'image/webp'];

interface Props {
    photos: Photo[];
}

export default function PhotosIndex({ photos }: Props) {
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const [uploadErrors, setUploadErrors] = useState<string[]>([]);

    const isUploading = uploadProgress !== null;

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
                        <PhotoGallery photos={photos} />
                    </section>
                </main>
            </div>
        </>
    );
}
