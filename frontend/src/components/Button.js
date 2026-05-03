const styleMap = {
  primary: 'rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-200/50 hover:opacity-95',
  secondary: 'rounded-2xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
};

export default function Button({ variant = 'primary', disabled = false, className = '', children, ...props }) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold transition ${styleMap[variant]} ${disabled ? 'cursor-not-allowed opacity-60' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
