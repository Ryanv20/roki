// central session storage for user submission
export interface UserData {
  name: string | null;
}

let sessionData: UserData = { name: null };

/**
 * Accepts user submission from UI layer
 */
export function submitUserData(payload: { name: string }): UserData {
  if (!payload?.name) throw new Error("Invalid user submission");

  sessionData = { name: payload.name.trim() };
  return sessionData;
}

/**
 * Read-only access for other consumers
 */
export function getUserData(): UserData {
  return sessionData;
}

/**
 * Hard reset (future-proofing)
 */
export function clearUserData(): void {
  sessionData = { name: null };
}
