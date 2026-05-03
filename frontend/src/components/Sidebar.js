const menuItems = [
  { key: 'test', label: 'Test', icon: '📋' },
  { key: 'selenium', label: 'Selenium', icon: '🤖' },
  { key: 'history', label: 'History', icon: '📜' },
];

export default function Sidebar({ activeTab, setActiveTab, user, onLogout }) {
  return (
    <aside className="flex min-h-screen flex-col justify-between bg-slate-950 px-6 py-8 text-slate-100 shadow-xl shadow-slate-900/10 lg:w-80">
      <div className="space-y-10">
        <div className="space-y-3">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-indigo-500 text-2xl shadow-lg shadow-indigo-500/20">
            🚀
          </div>
          <div>
            <p className="text-sm text-slate-400">AI QA SaaS</p>
            <h1 className="text-2xl font-semibold">AI QA Tool</h1>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left text-sm transition ${
                activeTab === item.key
                  ? 'bg-slate-800 text-white shadow-xl shadow-slate-900/40'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Signed in as</p>
            <p className="text-lg font-semibold">{user.name}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
