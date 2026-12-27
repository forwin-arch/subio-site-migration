export const ADMIN_LOGIN_COOLDOWN_MS = 3000;

export function isAdminLoginAttemptBlocked(inProgress, cooldownUntil, now = Date.now()) {
  return inProgress || now < cooldownUntil;
}