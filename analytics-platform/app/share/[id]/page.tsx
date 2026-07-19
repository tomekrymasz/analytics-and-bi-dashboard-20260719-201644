import React from 'react';
import Link from 'next/link';
import { Award, BarChart3, PieChart, LineChart, Table, Globe } from 'lucide-react';
import { Card } from '@/components/ui-mock';

export default function SharedDashboardViewPage({ params }: { params: { id: string } }) {
  // Mock shared dashboard details loading
  const dashboardName = 'Executive Performance Dashboard';
  const description = 'Acme SaaS revenue, daily metrics, and performance analytics.';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="h-16 px-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-blue-500" />
          <span className="font-extrabold text-md tracking-wider text-white">InsightHub Shared View</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-900/40 px-2 py-0.5 rounded font-bold flex items-center gap-1">
            <Globe className="h-3 w-3" /> Live Shared Dashboard
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 p-8 max-w-6xl mx-auto w-full space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-white">{dashboardName}</h2>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">{description}</p>
        </div>

        {/* Charts Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <Card className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-850">
              <h4 className="text-xs font-bold text-white">Monthly Growth Analysis</h4>
              <span className="text-[9px] bg-blue-950 text-blue-400 px-2 py-0.5 rounded uppercase font-bold font-mono">Bar Chart</span>
            </div>
            
            {/* Mock Graph Bar */}
            <div className="h-44 bg-slate-950 rounded flex items-end p-4 gap-3 border border-slate-900">
              {[60, 45, 90, 110, 80, 120, 140, 130].map((val, idx) => (
                <div key={idx} className="flex-1 bg-blue-600/70 rounded-t" style={{ height: `${(val / 150) * 100}%` }} />
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-850">
              <h4 className="text-xs font-bold text-white">Distribution Allocation</h4>
              <span className="text-[9px] bg-indigo-950 text-indigo-400 px-2 py-0.5 rounded uppercase font-bold font-mono">Pie Chart</span>
            </div>

            <div className="h-44 bg-slate-950 rounded flex items-center justify-center border border-slate-900">
              <PieChart className="h-16 w-16 text-indigo-500" />
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
