// Dorsal fork: never auto-update into official Orca builds. Set DORSAL_ENABLE_UPDATES=1 once the fork publishes its own feed; tests keep upstream behavior.
export const DORSAL_UPDATES_DISABLED =
  process.env.DORSAL_ENABLE_UPDATES !== '1' && process.env.VITEST !== 'true'
