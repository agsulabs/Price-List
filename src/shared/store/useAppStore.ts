// shared/store/useAppStore.ts
import { create } from 'zustand';
import { PageName } from '../types/page'

interface AppStore {
    page: PageName;
    dbReady: boolean;
    setPage: (page: PageName) => void;
    setDbReady: (ready: boolean) => void;
}

export const useAppStore = create<AppStore>((set) => ({
    page: 'products',
    dbReady: false,
    setPage: (page) => set({ page }),
    setDbReady: (dbReady) => set({ dbReady }),
}));
