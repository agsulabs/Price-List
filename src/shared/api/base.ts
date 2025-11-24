// shared/api/base.ts
import Database from '@tauri-apps/plugin-sql';

class DatabaseManager {
    private static instance: DatabaseManager;
    private db: Database | null = null;

    private constructor() {}

    static getInstance(): DatabaseManager {
        if (!DatabaseManager.instance) {
            DatabaseManager.instance = new DatabaseManager();
        }
        return DatabaseManager.instance;
    }

    async getDb(): Promise<Database> {
        if (this.db) return this.db;

        this.db = await Database.load('sqlite:price_list.database');
        console.log('Database initialized');
        return this.db;
    }
}

const dbManager = DatabaseManager.getInstance();

// ЭКСПОРТИРУЕМ!
export const initDatabase = async (): Promise<Database> => {
    return await dbManager.getDb();
};

export const db = {
    async execute(sql: string, params: any[] = []): Promise<any> {
        const database = await initDatabase();  // используем внутри
        return await database.execute(sql, params);
    },

    async query<T = any>(sql: string, params: any[] = []): Promise<T[]> {
        const database = await initDatabase();
        const rows = await database.select<T[]>(sql, params);
        return rows ?? [];
    },
};
