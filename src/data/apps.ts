/** Stable application IDs with reader-facing names. */
export const appLabels = {
  slackbot: 'Slackbot',
  me: 'F3 Me',
  map: 'Map',
  admin: 'Admin portal',
  auth: 'Sign-in',
  'region-pages': 'Region pages',
  homepage: 'F3 Nation website',
  api: 'API',
} as const;
export type AppId = keyof typeof appLabels;
export const appIds = Object.keys(appLabels) as [AppId, ...AppId[]];
