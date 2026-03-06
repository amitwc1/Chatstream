import { useState } from 'react';

export default function ReportModal({ onReport, onClose }) {
  const [reason, setReason] = useState('');

  const reasons = [
    { id: 'inappropriate', label: 'Inappropriate Content' },
    { id: 'spam', label: 'Spam / Advertising' },
    { id: 'harassment', label: 'Harassment / Bullying' },
    { id: 'other', label: 'Other' },
  ];

  const handleSubmit = () => {
    if (!reason) return;
    onReport(reason);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-surface-dark rounded-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-700 shadow-2xl">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Report User</h3>
        <p className="text-sm text-slate-500 mb-4">Select a reason for your report.</p>

        <div className="space-y-2 mb-6">
          {reasons.map((r) => (
            <label
              key={r.id}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border transition-colors ${
                reason === r.id
                  ? 'border-primary bg-primary/10'
                  : 'border-slate-200 dark:border-slate-700 hover:border-primary/50'
              }`}
            >
              <input
                type="radio"
                name="reason"
                value={r.id}
                checked={reason === r.id}
                onChange={(e) => setReason(e.target.value)}
                className="accent-primary"
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{r.label}</span>
            </label>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white font-semibold text-sm hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!reason}
            className="flex-1 h-11 rounded-xl bg-rose-500 text-white font-semibold text-sm hover:bg-rose-600 transition-colors disabled:opacity-50"
          >
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
}
