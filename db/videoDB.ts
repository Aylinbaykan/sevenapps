import { SQLiteDatabase, openDatabaseSync } from 'expo-sqlite';

type VideoItem = {
    id: string;
    uri: string;
    thumbnailUri: string;
    name: string;
    description: string;
};

// Singleton DB instance
let db: SQLiteDatabase | null = null;

export const getDatabase = () => {
    if (!db) {
        db = openDatabaseSync('videoDiary.db');
    }
    return db;
};

export const setupDatabase = async () => {
    const db = getDatabase();
    try {
        await db.execAsync(`
            CREATE TABLE IF NOT EXISTS cropped_videos (
                id TEXT PRIMARY KEY,
                uri TEXT,
                thumbnailUri TEXT,
                name TEXT,
                description TEXT
            )
        `);
    } catch (error) {
        console.error('DB setup failed:', error);
        throw error;
    }
};

export const loadVideosFromDB = async (): Promise<VideoItem[]> => {
    const db = getDatabase();
    const result = await db.getAllAsync<VideoItem>(
        'SELECT * FROM cropped_videos'
    );
    return result ?? [];
};

export const saveVideoToDB = async (video: VideoItem) => {
    const { id, uri, thumbnailUri, name, description } = video;
    const db = getDatabase();
    await db.runAsync(
        'INSERT INTO cropped_videos (id, uri, thumbnailUri, name, description) VALUES (?, ?, ?, ?, ?)',
        [id, uri, thumbnailUri ?? '', name, description]
    );
};

export const updateVideoInDB = async (id: string, updates: Partial<VideoItem>) => {
    const db = getDatabase();
    const fields = Object.keys(updates);
    const values = Object.values(updates);

    const setClause = fields.map((field) => `${field} = ?`).join(', ');

    await db.runAsync(`UPDATE cropped_videos SET ${setClause} WHERE id = ?`, [
        ...values,
        id,
    ]);
};

export const deleteVideoFromDB = async (id: string) => {
    const db = getDatabase();
    await db.runAsync('DELETE FROM cropped_videos WHERE id = ?', [id]);
};
