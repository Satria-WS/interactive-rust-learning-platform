/**
 * Cache tags shared by the `use cache` query scopes and the Server Actions
 * that invalidate them. Tags must stay under 256 characters.
 */
export const CURRICULUM_TAG = "curriculum";

export function userCacheTag(userId: string): string {
  return `user:${userId}`;
}
