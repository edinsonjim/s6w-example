export type PhotoStatus = 'pending' | 'processing' | 'ready' | 'failed';

export type PhotoStatusFilter = 'all' | 'processing' | 'ready';

export interface Photo {
    id: number;
    originalName: string;
    originalPath: string;
    thumbnailPath: string | null;
    status: PhotoStatus;
    errorMessage: string | null;
    createdAt: string;
    updatedAt: string;
}
