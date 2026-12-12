export interface FrontendEnv {
  readonly apiBaseUrl: string;
}

export const frontendEnv: FrontendEnv = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
};
