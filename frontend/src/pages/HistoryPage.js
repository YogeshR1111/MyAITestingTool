import Card from '../components/Card';
import { mockHistory } from '../data/mockHistory';

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">History</h2>
            <p className="text-sm text-slate-500">UI-only activity history for your recent AI generations.</p>
          </div>
          <span className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700">Mock data only</span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {mockHistory.map((item) => (
          <Card key={item.id} className="border-slate-200">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.subtitle}</p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-slate-500">{item.date}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
