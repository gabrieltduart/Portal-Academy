type AuthFlow = "registration" | "recovery";
const KEY = "academy_pending_auth_flow";
export function getAuthFlow(): AuthFlow | null {
  const value = sessionStorage.getItem(KEY);
  return value === "registration" || value === "recovery" ? value : null;
}
export function setAuthFlow(flow: AuthFlow | null) {
  if (flow) sessionStorage.setItem(KEY, flow);
  else sessionStorage.removeItem(KEY);
}
