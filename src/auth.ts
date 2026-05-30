/* ═══════════════════════════════════════════
   SER OS – Login Auth Module
   ═══════════════════════════════════════════
   
   Este módulo maneja la autenticación local (sin backend).
   
   Usuarios demo:
   ┌────────────┬──────────────┬────────────┐
   │ Username   │ Display Name │ Password   │
   ├────────────┼──────────────┼────────────┤
   │ adriana    │ Adriana      │ 12345      │
   │ valentina  │ Valentina    │ 12345      │
   │ jose       │ Jose         │ 12345      │
   └────────────┴──────────────┴────────────┘

   Funciones exportadas:
   - validateLogin(username, password) → UserSession | null
   - loadSession()    → carga sesión guardada en localStorage
   - saveSession(s)   → persiste sesión en localStorage
   - clearSession()   → cierra sesión
*/

export interface UserSession {
  username: string;
  displayName: string;
}

const SESSION_KEY = 'seros-session';
const DEMO_PASSWORD = '12345';

/** Usuarios locales de demostración (sin backend). */
const DEMO_USERS: Record<string, string> = {
  adriana: 'Adriana',
  valentina: 'Valentina',
  jose: 'Jose',
};

/**
 * Carga la sesión guardada previamente en localStorage.
 * Retorna null si no existe sesión o si el usuario ya no es válido.
 */
export function loadSession(): UserSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserSession;
    const displayName = DEMO_USERS[parsed.username];
    if (!displayName) {
      clearSession();
      return null;
    }
    return { username: parsed.username, displayName };
  } catch {
    clearSession();
    return null;
  }
}

/**
 * Persiste la sesión activa en localStorage.
 */
export function saveSession(session: UserSession): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Elimina la sesión de localStorage (logout).
 */
export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

/**
 * Valida las credenciales de inicio de sesión.
 * El username es case-insensitive. La contraseña debe coincidir exactamente.
 * 
 * @param username - Nombre de usuario
 * @param password - Contraseña
 * @returns La sesión del usuario si las credenciales son válidas, null si no.
 */
export function validateLogin(
  username: string,
  password: string
): UserSession | null {
  const key = username.trim().toLowerCase();
  const displayName = DEMO_USERS[key];
  if (!displayName || password !== DEMO_PASSWORD) return null;
  return { username: key, displayName };
}
