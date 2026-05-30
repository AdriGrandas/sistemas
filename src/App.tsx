import { useState } from 'react';
import { loadSession, saveSession, clearSession, type UserSession } from './auth';
import { LoginScreen } from './components/LoginScreen';

/**
 * App principal — muestra el LoginScreen o la pantalla post-login.
 * Para el proyecto completo del SO, la pantalla post-login sería el Desktop.
 * Aquí se muestra una pantalla de bienvenida simple para demostrar el flujo.
 */
export default function App() {
  const [session, setSession] = useState<UserSession | null>(() => loadSession());

  const handleLogout = () => {
    clearSession();
    setSession(null);
  };

  // ── Si no hay sesión → Login ──
  if (!session) {
    return (
      <LoginScreen
        onSuccess={(s) => {
          saveSession(s);
          setSession(s);
        }}
      />
    );
  }

  // ── Sesión activa → Pantalla de bienvenida ──
  return (
    <div className="size-full flex flex-col items-center justify-center bg-[#060012] text-white" style={{ minHeight: '100vh' }}>
      {/* Fondo decorativo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] rounded-full blur-[100px] opacity-20"
          style={{ background: 'radial-gradient(ellipse, rgba(138,50,255,0.5), transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 text-center space-y-6">
        {/* Avatar del usuario */}
        <div
          className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-purple-600/50 to-pink-600/50 border-2 border-purple-400/30 flex items-center justify-center"
          style={{ boxShadow: '0 0 40px rgba(168,85,247,0.35)' }}
        >
          <span className="text-3xl font-bold text-purple-100">
            {session.displayName.charAt(0).toUpperCase()}
          </span>
        </div>

        <div>
          <h1 className="text-3xl font-light text-white glow-text">
            ¡Bienvenido, {session.displayName}!
          </h1>
          <p className="text-purple-300/60 mt-2 text-sm">
            Has iniciado sesión como <span className="text-purple-200 font-mono">@{session.username}</span>
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-purple-200 text-sm font-medium hover:bg-white/10 hover:border-purple-400/30 transition-all active:scale-[0.98]"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
}
