export default function Input({ label, multiline = false, className = '', ...props }) {
  const baseClasses = 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100';

  return (
    <label className={`block text-sm text-slate-700 ${className}`}>
      {label && <span className="mb-2 block font-medium">{label}</span>}
      {multiline ? (
        <textarea className={`${baseClasses} min-h-[140px] resize-none`} {...props} />
      ) : (
        <input className={baseClasses} {...props} />
      )}
    </label>
  );
}
