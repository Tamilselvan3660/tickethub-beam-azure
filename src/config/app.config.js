/**
 * app.config.js — APP IDENTITY & AUTH CONFIG
 *
 * Branding, theme, and auth configuration only.
 * Routes are self-declared by each page (export const route).
 * Nav items are self-declared by each page (export const nav).
 * Tables are auto-discovered from mockData/*.json files.
 */

export const APP_CONFIG = {
  name: 'TicketHub',
  tagline: 'Every journey. Every experience. One ticket hub.',
  emoji: '🎟️',
  icon: 'Ticket',

  defaultTheme: 'system',
  defaultLoginRoute: '/login',
};

/**
 * Per-role auth routes and copy.
 * null when the app has no distinct profiles (uses GENERIC_AUTH instead).
 */
export const AUTH_PROFILES = null;

/**
 * Fallback auth copy when AUTH_PROFILES is null or URL profile doesn't match.
 */
export const GENERIC_AUTH = {
  enabled: true,
  allowSignup: true,
  loginTitle: 'Welcome back to TicketHub',
  signupTitle: 'Create your TicketHub account',
  loginDescription: 'Sign in to keep your travel and entertainment plans together.',
  signupDescription: 'Create one account for every journey and experience.',
  redirectAfterAuth: '/account',
};
