import type {
  LoginInput,
  RegisterInput,
  SaveExperimentSessionInput,
  UserProfile,
} from '@virtuallab/shared';
import { frontendEnv } from '../config/env';

export interface AuthResponse {
  token: string;
  user: UserProfile;
}

async function requestJson<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) ?? {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${frontendEnv.apiBaseUrl}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => ({}))) as { message?: string };
    throw new Error(body.message ?? `Request failed (${response.status})`);
  }

  return (await response.json()) as T;
}

export const apiClient = {
  register(input: RegisterInput): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  login(input: LoginInput): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  saveSession(input: SaveExperimentSessionInput, token: string): Promise<{ session: unknown }> {
    return requestJson<{ session: unknown }>(
      '/experiments',
      {
        method: 'POST',
        body: JSON.stringify(input),
      },
      token
    );
  },
};
