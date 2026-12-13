/**
 * Base URL of the authenticated BEXIS application (Laravel + Inertia).
 *
 * Authentication, onboarding and the candidate/company workspaces live there,
 * not in this marketing site. Public CTAs point at this base URL.
 */
const appUrl = (process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:8000').replace(/\/+$/, '');

export const appRoutes = {
  login: `${appUrl}/login`,
  register: `${appUrl}/register`,
} as const;
