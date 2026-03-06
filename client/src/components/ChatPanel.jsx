import { useState, useRef, useEffect } from 'react';

export default function ChatPanel({ messages, onSendMessage, disabled }) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || disabled) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <aside className="w-96 flex flex-col bg-white dark:bg-surface-dark border-l border-slate-200 dark:border-slate-800 shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">chat_bubble</span>
          Live Chat
        </h3>
        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
          Moderated
        </span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-primary/5 border border-primary/10 rounded-lg p-3 text-xs text-primary text-center">
          Welcome to ChatStream! Be respectful to others.
        </div>

        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col gap-1 ${msg.from === 'you' ? 'items-end' : ''}`}>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold ${
                msg.from === 'system' ? 'text-yellow-500' :
                msg.from === 'you' ? 'text-primary' : 'text-emerald-500'
              }`}>
                {msg.from === 'system' ? 'System' : msg.from === 'you' ? 'You' : 'Stranger'}
              </span>
              <span className="text-[10px] text-slate-400">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className={`rounded-lg p-3 text-sm max-w-[85%] ${
              msg.from === 'you'
                ? 'bg-primary/10 text-primary rounded-tr-none'
                : msg.from === 'system'
                ? 'bg-yellow-500/10 text-yellow-200 rounded-tl-none'
                : 'bg-slate-100 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300 rounded-tl-none'
            }`}>
              {msg.message}
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark">
        <form onSubmit={handleSubmit} className="relative">
          <input
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-primary text-slate-900 dark:text-white placeholder:text-slate-500 outline-none"
            placeholder={disabled ? 'Connect to chat...' : 'Type a message...'}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={disabled}
          />
          <button
            className="absolute right-2 top-1.5 size-9 bg-primary text-white rounded-lg flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
            type="submit"
            disabled={disabled || !input.trim()}
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>
        </form>
        <p className="text-[10px] text-slate-500 mt-3 text-center">Press Enter to send</p>
      </div>
    </aside>
  );
}
