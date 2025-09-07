import { create } from 'zustand';
import {
    loadVideosFromDB,
    saveVideoToDB,
    updateVideoInDB,
    deleteVideoFromDB,
} from '../db/videoDB';

type VideoItem = {
    id: string;
    uri: string;
    thumbnailUri: string;
    name: string;
    description: string;
};

type VideoStore = {
    videos: VideoItem[];
    loadVideos: () => Promise<void>;
    addVideo: (video: VideoItem) => Promise<void>;
    updateVideo: (id: string, updates: Partial<VideoItem>) => Promise<void>;
    removeVideo: (id: string) => Promise<void>;
};

export const useVideoStore = create<VideoStore>((set, get) => ({
    videos: [],

    loadVideos: async () => {
        const videos = await loadVideosFromDB();
        set({ videos });
    },

    addVideo: async (video) => {
        await saveVideoToDB(video);
        set((state) => ({ videos: [...state.videos, video] }));
    },

    updateVideo: async (id, updates) => {
        await updateVideoInDB(id, updates);
        set((state) => ({
            videos: state.videos.map((v) =>
                v.id === id ? { ...v, ...updates } : v
            ),
        }));
    },

    removeVideo: async (id) => {
        await deleteVideoFromDB(id);
        set((state) => ({
            videos: state.videos.filter((v) => v.id !== id),
        }));
    },
}));
