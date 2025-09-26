export declare global {
    type AnyObject = Record<string, unknown>;
    type AppMode = "cli" | "server" | undefined;
    namespace NodeJS {
        interface ProcessEnv {
            MODE: AppMode;
        }
    }
}
