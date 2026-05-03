export default function Card({ title, className = '', children }) {
  return (
    <div className={`rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft ${className}`}>
      {title && <h2 className="mb-4 text-xl font-semibold text-slate-900">{title}</h2>}
      {children}
    </div>
  );
}
