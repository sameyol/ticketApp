export const SESSION_KEY = "ticketapp_session";

export function saveSession(userData) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(userData));
}

export function getSession() {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function isAuthenticated() {
  return !!getSession();
}
