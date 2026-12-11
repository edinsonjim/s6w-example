export function UploadErrorList({ errors }: { errors: string[] }) {
    if (errors.length === 0) return null;

    return (
        <ul className="mt-4 list-inside list-disc rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
            {errors.map((uploadError) => (
                <li key={uploadError}>{uploadError}</li>
            ))}
        </ul>
    );
}
