import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-surface text-on-surface min-h-screen w-full flex items-center justify-center overflow-hidden font-body-md relative">
      {/* Background Decor (Minimalist) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-primary-container/5 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-tertiary-container/5 blur-[120px]"></div>
      </div>
      
      {/* Login Container */}
      <main className="relative z-10 w-full max-w-md px-6">
        <div className="glass-panel rounded-xl p-8 flex flex-col items-center text-center shadow-2xl">
          
          {/* Brand Logo */}
          <div className="w-16 h-16 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/.svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
              <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
              <line x1="16" x2="16" y1="2" y2="6"/>
              <line x1="8" x2="8" y1="2" y2="6"/>
              <line x1="3" x2="21" y1="10" y2="10"/>
              <path d="M8 14h.01"/>
              <path d="M12 14h.01"/>
              <path d="M16 14h.01"/>
              <path d="M8 18h.01"/>
              <path d="M12 18h.01"/>
              <path d="M16 18h.01"/>
            </svg>
          </div>
          
          {/* Title & Subtitle */}
          <h1 className="text-4xl font-bold text-on-surface mb-2">Horarios FRC</h1>
          <p className="text-on-surface-variant mb-10 max-w-[280px]">
            Proyecto independiente hecho por estudiantes para estudiantes.
          </p>
          
          {/* Actions */}
          <div className="w-full space-y-4">
            <Link href="/api/auth/google" className="w-full flex items-center justify-center gap-3 bg-on-surface text-surface py-3 px-4 rounded-lg font-semibold hover:bg-on-surface/90 transition-colors duration-200 active:scale-[0.98]">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="currentColor"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="currentColor"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="currentColor"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="currentColor"></path>
              </svg>
              Continuar con Google
            </Link>
          </div>
          
          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-outline-variant w-full">
            <p className="text-xs text-on-surface-variant opacity-70">
              Al continuar, aceptas nuestros términos de servicio y política de privacidad.
            </p>
          </div>
          
        </div>
      </main>
    </div>
  );
}
