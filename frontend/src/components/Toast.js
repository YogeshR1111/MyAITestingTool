export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const statusStyles = toast.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500';

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm">
      <div className={`rounded-3xl px-5 py-4 shadow-xl shadow-slate-900/10 ${statusStyles} text-white`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-semibold">{toast.title}</p>
            <p className="mt-1 text-sm text-slate-100/90">{toast.message}</p>
          </div>
          <button type="button" onClick={onDismiss} className="text-white/80 hover:text-white">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
