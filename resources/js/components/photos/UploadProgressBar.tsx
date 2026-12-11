import { useEffect, useState } from 'react';

const MINIMUM_VISIBLE_MS = 500;

export function UploadProgressBar({ progress }: { progress: number | null }) {
    const isUploading = progress !== null;
    const [hasUploaded, setHasUploaded] = useState(false);
    const [isShowingCompletion, setIsShowingCompletion] = useState(false);

    useEffect(() => {
        if (isUploading) {
            setHasUploaded(true);
            setIsShowingCompletion(false);

            return;
        }

        if (!hasUploaded) {
            return;
        }

        const holdTimeout = setTimeout(() => {
            setHasUploaded(false);
            setIsShowingCompletion(false);
        }, MINIMUM_VISIBLE_MS);

        setIsShowingCompletion(true);

        return () => clearTimeout(holdTimeout);
    }, [isUploading, hasUploaded]);

    if (!isUploading && !isShowingCompletion) {
        return null;
    }

    const displayedProgress = progress ?? 100;

    return (
        <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span>Uploading images…</span>
                <span>{displayedProgress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-200"
                    style={{ width: `${displayedProgress}%` }}
                />
            </div>
        </div>
    );
}
