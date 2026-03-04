export type Entity<T> = { id: string } & T;

export type MachineProviders = "HackTheBox" | "TryHackMe" | "None" | undefined;

export type WriteupEntity = Entity<{
    vendorId: string | number;
    vendorName: MachineProviders;
    title: string;
    description: string;
    protected: boolean;
    isPendingMigration: boolean;
    tags: string[];
    tools: string[] | never[];
    completedOn: string | never;
}>;

export type ChallengeEntity = Entity<{
    vendorId: string | number;
    vendorName: MachineProviders;
    title: string;
    description: string;
    protected: boolean;
    isPendingMigration: boolean;
    tags: string[];
    tools: string[] | never[];
}>;