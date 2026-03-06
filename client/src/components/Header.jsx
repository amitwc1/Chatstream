export default function Header({ onlineCount, onStartChat }) {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 px-6 py-4 lg:px-20">
      <div className="flex items-center gap-3">
        <div className="text-primary">
          <span className="material-symbols-outlined text-4xl">cyclone</span>
        </div>
        <h2 className="text-slate-900 dark:text-slate-100 text-xl font-black leading-tight tracking-tight">
          ChatStream
        </h2>
      </div>

      <div className="hidden md:flex flex-1 justify-center gap-8">
        <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-semibold transition-colors" href="#">Home</a>
        <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-semibold transition-colors" href="#">Features</a>
        <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-semibold transition-colors" href="#">Safety</a>
        <a className="text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary text-sm font-semibold transition-colors" href="#">Community</a>
      </div>

      <div className="flex items-center gap-4">
        {onlineCount > 0 && (
          <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            <span className="size-2 bg-primary rounded-full animate-pulse"></span>
            <span>{onlineCount.toLocaleString()} Online</span>
          </div>
        )}
        <button
          onClick={onStartChat}
          className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
        >
          Start Chatting
        </button>
      </div>
    </header>
  );
}
