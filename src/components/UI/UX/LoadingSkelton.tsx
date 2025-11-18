
export default function LoadingSkeleton() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 relative overflow-hidden">
      {/* decorative neon glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-20 -top-16 w-96 h-96 rounded-full blur-3xl opacity-30 neon-1"></div>
        <div className="absolute right-0 top-10 w-72 h-72 rounded-full blur-3xl opacity-25 neon-2"></div>
        <div className="absolute left-1/2 bottom-0 transform -translate-x-1/2 w-[40rem] h-64 rounded-full blur-2xl opacity-20 neon-3"></div>
      </div>

      <div className="w-full max-w-6xl px-6 py-10">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar skeleton */}
          <aside className="w-full md:w-1/4 rounded-2xl p-4 bg-gradient-to-b from-transparent to-gray-900/60 border border-gray-800 shadow-2xl backdrop-blur-sm">
            <div className="h-12 w-36 rounded-full animate-pulse bg-gradient-to-r from-gray-700/40 to-gray-800/40 mb-6 shadow-sm"></div>
            <nav className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-10 rounded-xl w-full md:w-4/5 animate-pulse bg-gradient-to-r from-gray-800/50 to-gray-700/30 border border-gray-800/60"
                />
              ))}
          </nav>
          </aside>

          {/* Main content skeleton */}
          <main className="flex-1 rounded-2xl p-6 bg-gradient-to-b from-gray-900/60 to-gray-800/40 border border-gray-800 shadow-2xl backdrop-blur-sm">
            <header className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="h-12 w-40 rounded-full animate-pulse bg-gradient-to-r from-gray-700/30 to-gray-600/20 shadow-inner"></div>
                <div className="hidden sm:block h-8 w-28 rounded-full animate-pulse bg-gradient-to-r from-gray-800/40 to-gray-700/30"></div>
              </div>

              <div className="flex items-center gap-3">
                <button className="px-4 py-2 rounded-xl transform transition-transform hover:scale-105 active:scale-95 shadow-lg border border-gray-700/60 bg-gradient-to-r from-transparent to-gray-800/30 animate-pulse">
                  <span className="h-4 w-16 block rounded bg-gray-700/40 animate-pulse" />
                </button>
                <div className="h-10 w-10 rounded-full animate-pulse bg-gradient-to-r from-gray-700/40 to-gray-600/20" />
              </div>
            </header>

            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 9 }).map((_, i) => (
                <article
                  key={i}
                  className="rounded-xl p-4 min-h-[120px] flex flex-col justify-between border border-gray-800/60 bg-gradient-to-b from-gray-900/30 to-gray-800/30 shadow-lg transform transition-transform hover:scale-[1.02]"
                  aria-busy="true"
                >
                  <div>
                    <div className="h-5 w-3/4 rounded-md animate-pulse bg-gradient-to-r from-gray-700/30 to-gray-600/20 mb-3" />
                    <div className="h-3 w-1/2 rounded-md animate-pulse bg-gradient-to-r from-gray-800/30 to-gray-700/20" />
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="h-8 w-20 rounded-full animate-pulse bg-gradient-to-r from-gray-800/30 to-gray-700/20"></div>
                    <div className="h-8 w-8 rounded-full animate-pulse bg-gradient-to-r from-gray-700/30 to-gray-600/20"></div>
                  </div>
                </article>
              ))}
            </section>

            <footer className="mt-6 flex items-center justify-between">
              <div className="h-4 w-48 rounded-md animate-pulse bg-gradient-to-r from-gray-700/30 to-gray-600/20" />
              <div className="flex items-center gap-3">
                <div className="h-10 w-28 rounded-lg animate-pulse bg-gradient-to-r from-gray-700/30 to-gray-600/20" />
                <div className="h-10 w-10 rounded-lg animate-pulse bg-gradient-to-r from-gray-700/30 to-gray-600/20" />
              </div>
            </footer>
          </main>
        </div>
      </div>

      {/* Component-scoped styles (move these into your global CSS or Tailwind config if you prefer) */}
      <style>{`
        .neon-1 { background: radial-gradient(circle at 30% 30%, rgba(99,102,241,0.45), transparent 30%); }
        .neon-2 { background: radial-gradient(circle at 70% 30%, rgba(16,185,129,0.35), transparent 30%); }
        .neon-3 { background: radial-gradient(circle at 50% 40%, rgba(236,72,153,0.18), transparent 30%); }

        /* subtle moving glow */
        @keyframes floatGlow {
          0% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(4deg); }
          100% { transform: translateY(0) rotate(0deg); }
        }
        .neon-1, .neon-2, .neon-3 { animation: floatGlow 6s ease-in-out infinite; }

        /* stronger inner neon edge for cards */
        .shadow-2xl { box-shadow: 0 10px 30px rgba(2,6,23,0.6), 0 0 40px rgba(99,102,241,0.04); }

        /* tweak animate-pulse to feel more neon and less dull */
        .animate-pulse { animation: pulseNeon 1.8s linear infinite; }
        @keyframes pulseNeon {
          0% { opacity: 0.65; filter: saturate(0.9) drop-shadow(0 0 6px rgba(99,102,241,0.03)); }
          50% { opacity: 1; filter: saturate(1.1) drop-shadow(0 0 18px rgba(99,102,241,0.06)); }
          100% { opacity: 0.65; filter: saturate(0.9) drop-shadow(0 0 6px rgba(99,102,241,0.03)); }
        }
      `}</style>
    </div>
  );
}
