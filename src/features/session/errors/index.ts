export const AUTH_ERROR_MESSAGE = 'Authentication is required for accessing this route';

export class AuthenticationError extends Error {
  constructor() {
    super(AUTH_ERROR_MESSAGE);
    this.name = 'AuthenticationError';
  }
}

// Helper for detecting the error class, even after hydration
export const isAuthError = (error: Error) =>
  error instanceof AuthenticationError || error.message === AUTH_ERROR_MESSAGE;
