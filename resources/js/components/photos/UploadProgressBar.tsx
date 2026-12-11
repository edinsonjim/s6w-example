export function UploadProgressBar({ progress }: { progress: number | null }) {
    if (progress === null) return null;

    return (
        <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span>Uploading images…</span>
                <span>{progress}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-200"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
