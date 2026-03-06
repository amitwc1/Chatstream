export default function LandingPage({ onStartChat, onlineCount }) {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden hero-gradient">
      <div className="layout-container flex h-full grow flex-col">
        <main className="flex-1">
          {/* Hero Section */}
          <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-primary/20 text-primary w-fit">
                    Live Connections
                  </span>
                  <h1 className="text-slate-900 dark:text-white text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
                    Meet New People <span className="text-primary">Instantly</span>
                  </h1>
                  <p className="text-slate-600 dark:text-slate-400 text-lg lg:text-xl leading-relaxed max-w-[500px]">
                    Experience the thrill of real-time video connections with people from around the globe. Safe, anonymous, and instant.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={onStartChat}
                    className="flex items-center justify-center gap-2 min-w-[200px] cursor-pointer rounded-xl h-14 px-8 bg-primary text-white text-lg font-bold hover:scale-[1.02] transition-transform shadow-xl shadow-primary/30"
                  >
                    <span className="material-symbols-outlined">videocam</span>
                    Start Video Chat
                  </button>
                  <button className="flex items-center justify-center gap-2 min-w-[200px] cursor-pointer rounded-xl h-14 px-8 bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white text-lg font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                    Learn More
                  </button>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-300"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-400"></div>
                    <div className="w-8 h-8 rounded-full border-2 border-background-dark bg-slate-500"></div>
                  </div>
                  <span>Joined by {onlineCount > 0 ? `${onlineCount.toLocaleString()}+` : '10k+'} users today</span>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-primary/30 to-teal-500/30 blur-3xl rounded-full"></div>
                <div className="relative aspect-video w-full bg-slate-200 dark:bg-slate-800 rounded-2xl border border-slate-300 dark:border-slate-700 overflow-hidden shadow-2xl shadow-black/50">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <span className="text-white font-bold tracking-wide">
                        LIVE NOW: {onlineCount > 0 ? onlineCount.toLocaleString() : '4,281'} ONLINE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-slate-100/50 dark:bg-slate-900/50 py-24">
            <div className="mx-auto max-w-[1200px] px-6">
              <div className="flex flex-col gap-4 text-center mb-16">
                <h2 className="text-slate-900 dark:text-white text-3xl lg:text-5xl font-black tracking-tight">
                  Why Choose ChatStream?
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg max-w-[700px] mx-auto">
                  Our platform is designed for seamless, secure, and exciting social discovery. Connect without boundaries.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <FeatureCard icon="shuffle" title="Random Chat" description="Match with random strangers instantly with our lightning-fast connection algorithm. No waiting, just talking." />
                <FeatureCard icon="lock_person" title="Anonymous" description="No personal information required. Your privacy is our top priority. Browse and chat without leaving a trace." />
                <FeatureCard icon="public" title="Global Users" description="Connect with a diverse community of users from over 190 countries. Experience new cultures from home." />
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mx-auto max-w-[1200px] px-6 py-24">
            <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-12 lg:p-20 text-center border border-slate-800 shadow-2xl">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-teal-500/10 blur-[120px] rounded-full"></div>
              <div className="relative z-10 flex flex-col items-center gap-8">
                <h2 className="text-white text-4xl lg:text-6xl font-black tracking-tight max-w-[800px]">
                  Ready to join the stream?
                </h2>
                <p className="text-slate-400 text-lg lg:text-xl max-w-[600px]">
                  Jump into a conversation now and meet someone new in seconds. Thousands are waiting to talk to you.
                </p>
                <button
                  onClick={onStartChat}
                  className="group flex items-center justify-center gap-3 min-w-[240px] cursor-pointer rounded-xl h-16 px-10 bg-primary text-white text-xl font-bold hover:scale-105 transition-all shadow-2xl shadow-primary/40"
                >
                  Start Video Chat Now
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-6 py-12">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
              <div className="flex items-center gap-3">
                <div className="text-primary">
                  <span className="material-symbols-outlined text-3xl">cyclone</span>
                </div>
                <h2 className="text-slate-900 dark:text-slate-100 text-xl font-black">ChatStream</h2>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Privacy Policy</a>
                <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Terms of Service</a>
                <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Safety Guidelines</a>
                <a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Cookie Policy</a>
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm border-t border-slate-100 dark:border-slate-900 pt-8">
              <p>&copy; 2024 ChatStream Inc. All rights reserved.</p>
              <div className="flex gap-6">
                <a className="hover:text-primary transition-colors" href="#">Twitter</a>
                <a className="hover:text-primary transition-colors" href="#">Instagram</a>
                <a className="hover:text-primary transition-colors" href="#">Discord</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="group flex flex-col gap-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/5">
      <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        <span className="material-symbols-outlined text-3xl">{icon}</span>
      </div>
      <div className="flex flex-col gap-3">
        <h3 className="text-slate-900 dark:text-white text-xl font-bold">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
