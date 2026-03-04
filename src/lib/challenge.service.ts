import type { ChallengeEntity } from "./models";

export const ChallengeService = {
    getAll: async (): Promise<ChallengeEntity[]> => {
        const db = await import('./challenges.db.json');
        return db.default as ChallengeEntity[];
    },
    getDetails: async (entity: ChallengeEntity): Promise<any> => {
        return await (await fetch(`public/data/challenges/${entity.id}.challenge.json`)).json()
    }
}