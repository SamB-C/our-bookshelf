declare global {
    namespace NodeJS {
        interface ProcessEnv {
          DATABASE_URL: string;
          SESSION_TIME_LIMIT: number;
          MAX_RECOMMENDATIONS: number;
        }
    }
}

export { };
