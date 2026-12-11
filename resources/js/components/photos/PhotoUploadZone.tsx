import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';

import { PhotoDropIcon } from './PhotoIcons';

interface PhotoUploadZoneProps {
    acceptedTypes: string[];
    isUploading: boolean;
    onFilesSelected: (files: File[]) => void;
}

export function PhotoUploadZone({ acceptedTypes, isUploading, onFilesSelected }: PhotoUploadZoneProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const notifySelectedFiles = (files: File[]) => {
        if (fileInputRef.current) fileInputRef.current.value = '';
        onFilesSelected(files);
    };

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        setIsDragging(false);
        notifySelectedFiles(Array.from(event.dataTransfer.files).filter((file) => acceptedTypes.includes(file.type)));
    };

    const handleFileSelection = (event: ChangeEvent<HTMLInputElement>) => {
        notifySelectedFiles(Array.from(event.target.files ?? []));
    };

    return (
        <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 transition-colors ${
                isDragging
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-500/10'
                    : 'border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-900'
            }`}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept={acceptedTypes.join(',')}
                multiple
                hidden
                onChange={handleFileSelection}
            />

            <PhotoDropIcon className="h-10 w-10 text-zinc-400 dark:text-zinc-500" />

            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">Drag and drop images here</p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500">up to 5 MB per image</p>

            <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="mt-4 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
                Choose images
            </button>
        </div>
    );
}
