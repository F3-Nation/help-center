/** Stable application IDs with reader-facing names. */
export const appLabels = {
  slackbot: 'Slackbot',
  me: 'F3 Me',
  map: 'F3 Map',
  admin: 'F3 Admin',
  auth: 'Sign-in',
  'region-pages': 'Region Pages',
  homepage: 'F3 Nation website',
  api: 'API',
} as const;
export type AppId = keyof typeof appLabels;
export const appIds = Object.keys(appLabels) as [AppId, ...AppId[]];
