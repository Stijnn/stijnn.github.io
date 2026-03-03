import type { WriteupEntity } from "./models";

export const WriteupService = {
    getAllWriteups: async (): Promise<WriteupEntity[]> => {
        const db = await import('./writeups.db.json');
        return db.default as WriteupEntity[];
    },
    getDetails: async (entity: WriteupEntity): Promise<any> => {
        return await (await fetch(`public/data/machines/${entity.id}.machine.json`)).json()
    }
}