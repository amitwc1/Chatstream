import { useState } from 'react';
import ChatPanel from './ChatPanel';
import ReportModal from './ReportModal';

export default function VideoChat({
  status,
  STATUS,
  messages,
  onlineCount,
  micEnabled,
  camEnabled,
  connectionState,
  localVideoRef,
  remoteVideoRef,
  onStart,
  onSkip,
  onStop,
  onSendMessage,
  onToggleMic,
  onToggleCam,
  onReport,
  onBackToLanding,
}) {
  const [showReport, setShowReport] = useState(false);

  const isConnected = status === STATUS.CONNECTED;
  const isSearching = status === STATUS.SEARCHING;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
      {/* Top Nav */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark/50 backdrop-blur-md z-20">
        <div className="flex items-center gap-6">
          <button onClick={onBackToLanding} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">videocam</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">ChatStream</h1>
          </button>
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
          <ConnectionBadge status={status} STATUS={STATUS} connectionState={connectionState} />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold">
            <span className="size-2 bg-primary rounded-full animate-pulse"></span>
            <span>{onlineCount > 0 ? onlineCount.toLocaleString() : '...'} Online</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Video Area */}
        <div className="flex-1 relative flex flex-col bg-black overflow-hidden">
          {/* Remote Video */}
          <div className="flex-1 flex items-center justify-center relative bg-gradient-to-br from-slate-900 to-black">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className={`absolute inset-0 w-full h-full object-cover ${isConnected ? 'block' : 'hidden'}`}
            />

            {/* Searching/Idle overlay */}
            {!isConnected && (
              <div className="relative z-10 text-center">
                <div className="size-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 border border-primary/30">
                  <span className={`material-symbols-outlined text-5xl text-primary ${isSearching ? 'animate-pulse' : ''}`}>
                    {isSearching ? 'person_search' : 'videocam'}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-white">
                  {isSearching ? 'Searching for someone new...' : 'Ready to connect'}
                </h3>
                <p className="text-slate-400 mt-2">
                  {isSearching ? 'Connecting you to a random stranger' : 'Press START to begin'}
                </p>
              </div>
            )}

            {/* Local Preview */}
            <div className="absolute bottom-6 left-6 w-48 aspect-video bg-slate-800 rounded-xl overflow-hidden border-2 border-white/10 shadow-2xl z-20 group">
              <video
                ref={localVideoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {!camEnabled && (
                <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                  <span className="material-symbols-outlined text-slate-500 text-3xl">videocam_off</span>
                </div>
              )}
              <div className="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 rounded text-[10px] text-white font-bold uppercase tracking-wider">
                You
              </div>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="bg-surface-dark/90 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-t border-white/5">
            <div className="flex items-center gap-3">
              <button
                onClick={onStart}
                disabled={isSearching || isConnected}
                className="h-12 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined fill-icon">play_arrow</span>
                START
              </button>
              <button
                onClick={onSkip}
                disabled={!isConnected && !isSearching}
                className="h-12 px-8 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined">skip_next</span>
                NEXT
              </button>
              <button
                onClick={onStop}
                disabled={status === STATUS.IDLE}
                className="h-12 w-12 bg-rose-500/20 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl flex items-center justify-center transition-all border border-rose-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined">stop</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onToggleMic}
                className={`h-12 w-12 rounded-xl flex items-center justify-center transition-all border ${
                  micEnabled
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                    : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                }`}
              >
                <span className="material-symbols-outlined">{micEnabled ? 'mic' : 'mic_off'}</span>
              </button>
              <button
                onClick={onToggleCam}
                className={`h-12 w-12 rounded-xl flex items-center justify-center transition-all border ${
                  camEnabled
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                    : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                }`}
              >
                <span className="material-symbols-outlined">{camEnabled ? 'videocam' : 'videocam_off'}</span>
              </button>
              <div className="w-px h-8 bg-slate-700 mx-2"></div>
              <button
                onClick={() => setShowReport(true)}
                disabled={!isConnected}
                className="h-12 w-12 bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-400 rounded-xl flex items-center justify-center transition-all border border-slate-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined">report</span>
              </button>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        <ChatPanel
          messages={messages}
          onSendMessage={onSendMessage}
          disabled={!isConnected}
        />
      </main>

      {/* Report Modal */}
      {showReport && (
        <ReportModal
          onReport={onReport}
          onClose={() => setShowReport(false)}
        />
      )}
    </div>
  );
}

function ConnectionBadge({ status, STATUS, connectionState }) {
  let label, color;
  switch (status) {
    case STATUS.SEARCHING:
      label = 'Searching...';
      color = 'text-yellow-400 bg-yellow-400/10';
      break;
    case STATUS.CONNECTED:
      label = connectionState === 'connected' ? 'Connected' : 'Establishing...';
      color = connectionState === 'connected' ? 'text-emerald-400 bg-emerald-400/10' : 'text-yellow-400 bg-yellow-400/10';
      break;
    default:
      label = 'Idle';
      color = 'text-slate-400 bg-slate-400/10';
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${color}`}>
      {label}
    </span>
  );
}
