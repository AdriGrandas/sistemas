import { useState, useEffect, FormEvent } from 'react';
import { Lock, User, Eye, EyeOff, LogIn } from 'lucide-react';
import { validateLogin, type UserSession } from '../auth';

interface LoginScreenProps {
  onSuccess: (session: UserSession) => void;
}

export function LoginScreen({ onSuccess }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState(() => new Date());

  // Animación de entrada (delay breve para activar CSS transition)
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Reloj en tiempo real
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    setError('');
    setIsLoading(true);

    // Delay visual para que el spinner sea perceptible
    await new Promise((r) => setTimeout(r, 700));

    const session = validateLogin(username, password);

    if (!session) {
      setError('Usuario o contraseña incorrectos');
      setIsLoading(false);
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }

    // Éxito — isLoading queda true mientras se monta el escritorio
    onSuccess(session);
  };

  const hours = time.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  const date = time.toLocaleDateString('es', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="size-full relative overflow-hidden bg-[#060012] select-none flex flex-col" style={{ minHeight: '100vh' }}>

      {/* ═══ Fondo con ilustración y veladuras ═══ */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Imagen de fondo — si no existe /login-bg.png, se ve solo el gradiente */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: 'url(/login-bg.png)' }}
          aria-hidden
        />
        {/* Velos de oscurecimiento */}
        <div className="absolute inset-0 bg-[#060012]/68" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1b003a]/80 via-[#090014]/55 to-[#04000a]/42" />

        {/* Orbes animados con gradiente radial */}
        <div
          className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[130%] h-[100%] rounded-full blur-[50px]"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(138,50,255,0.18) 0%, rgba(0,0,0,0) 65%)',
            animation: 'orb-float 8s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[90%] h-[60%] rounded-full blur-[60px]"
          style={{
            background: 'radial-gradient(ellipse at bottom, rgba(236,72,153,0.2) 0%, rgba(168,85,247,0.10) 40%, rgba(0,0,0,0) 70%)',
            animation: 'orb-float 11s ease-in-out infinite reverse',
          }}
        />
        {/* Partícula decorativa izquierda */}
        <div
          className="absolute top-[20%] left-[10%] w-72 h-72 rounded-full blur-[80px] opacity-30"
          style={{
            background: 'radial-gradient(ellipse, rgba(99,40,255,0.5), transparent 70%)',
            animation: 'orb-float 13s ease-in-out infinite 2s',
          }}
        />
        {/* Partícula decorativa derecha */}
        <div
          className="absolute bottom-[15%] right-[5%] w-56 h-56 rounded-full blur-[70px] opacity-20"
          style={{
            background: 'radial-gradient(ellipse, rgba(236,72,153,0.6), transparent 70%)',
            animation: 'orb-float 10s ease-in-out infinite 1s',
          }}
        />
      </div>

      {/* ═══ Reloj ═══ */}
      <header
        className="relative z-10 shrink-0 pt-14 pb-8 text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'none' : 'translateY(-12px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <div className="text-7xl font-light text-white tracking-tight glow-text tabular-nums">
          {hours}
        </div>
        <div className="text-lg text-purple-100/90 capitalize mt-2">{date}</div>
      </header>

      {/* ═══ Panel de Login ═══ */}
      <main className="relative z-20 flex-1 flex items-start justify-center px-4 pb-10 min-h-0">
        <form
          onSubmit={handleSubmit}
          className={[
            'w-full max-w-sm glass-panel border border-white/10 rounded-2xl p-8',
            'shadow-[0_15px_40px_rgba(138,50,255,0.3)] neon-border',
            mounted ? 'login-panel-enter' : 'opacity-0',
            shake ? 'shake' : '',
          ].join(' ')}
        >
          {/* Avatar + Título */}
          <div className="flex flex-col items-center mb-8">
            <div
              className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600/40 to-pink-600/40 border border-purple-400/30 flex items-center justify-center mb-4"
              style={{ boxShadow: '0 0 30px rgba(168,85,247,0.35), 0 0 60px rgba(168,85,247,0.12)' }}
            >
              <User className="w-10 h-10 text-purple-200" />
            </div>
            <h1 className="text-xl font-semibold text-white tracking-wide">SER OS</h1>
            <p className="text-xs text-purple-300/70 mt-1">Inicia sesión para continuar</p>
          </div>

          {/* Campos del formulario */}
          <div className="space-y-4">
            {/* Campo: Usuario */}
            <div>
              <label htmlFor="login-username" className="text-[10px] uppercase tracking-widest text-purple-300/80 mb-1.5 block">
                Usuario
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400/60 pointer-events-none" />
                <input
                  id="login-username"
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setError(''); }}
                  autoComplete="username"
                  disabled={isLoading}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-purple-300/30 outline-none focus:border-purple-400/50 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.15)] disabled:opacity-50 transition-all"
                />
              </div>
            </div>

            {/* Campo: Contraseña */}
            <div>
              <label htmlFor="login-password" className="text-[10px] uppercase tracking-widest text-purple-300/80 mb-1.5 block">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400/60 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(''); }}
                  autoComplete="current-password"
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder-purple-300/30 outline-none focus:border-purple-400/50 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.15)] disabled:opacity-50 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400/60 hover:text-purple-200 transition-colors"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mensaje de error */}
          {error && (
            <p className="mt-4 text-center text-sm text-pink-400 bg-pink-500/10 border border-pink-500/20 rounded-lg py-2 px-3 transition-all">
              {error}
            </p>
          )}

          {/* Botón de envío */}
          <button
            type="submit"
            disabled={isLoading || !username.trim() || !password}
            className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium text-sm tracking-wide hover:from-purple-500 hover:to-pink-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-[0_8px_25px_rgba(168,85,247,0.35)] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="spinner w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Iniciando sesión…
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                Iniciar sesión
              </>
            )}
          </button>


        </form>
      </main>

      {/* Footer */}
      <footer className="relative z-10 shrink-0 pb-4 text-center">
        <p className="text-[10px] text-purple-400/30">SER OS v1.0 · Sistema de Autenticación</p>
      </footer>
    </div>
  );
}
