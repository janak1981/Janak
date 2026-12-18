import { isAuthSessionMissingError, type AuthError } from "@supabase/supabase-js";

/**
 * getUser() reports "nobody is signed in" as an error. That, and an expired or
 * rejected session, only mean the visitor has to sign in. Anything else
 * (network failure, 5xx) means the auth service itself could not answer.
 */
export function isSignedOutError(error: AuthError) {
  if (isAuthSessionMissingError(error)) return true;
  return [400, 401, 403, 404].includes(error.status ?? 0);
}
