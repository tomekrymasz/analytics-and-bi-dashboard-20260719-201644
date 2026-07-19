import React from 'react';
import { Award, BarChart3, Globe } from 'lucide-react';
import { Card } from '@/components/ui-mock';

export default function EmbedWidgetPage({ params }: { params: { id: string } }) {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen p-4 flex flex-col justify-between">
      {/* Widget Grid Layout */}
      <Card className="flex-1 flex flex-col justify-between p-4 bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-slate-850">
          <div>
            <h4 className="text-xs font-bold text-white">Embedded Metrics Analysis</h4>
            <p className="text-[10px] text-slate-500 mt-0.5">Widget ID: {params.id}</p>
          </div>
          <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-900/40 px-2 py-0.5 rounded font-bold flex items-center gap-1">
            <Globe className="h-3 w-3 text-emerald-500" /> Secured Live Embed
          </span>
        </div>

        {/* Embedded Bar Visual */}
        <div className="h-32 bg-slate-950 rounded flex items-end p-4 gap-2 border border-slate-900">
          {[40, 80, 50, 95, 110, 75, 130].map((val, idx) => (
            <div key={idx} className="flex-1 bg-blue-600/70 rounded-t" style={{ height: `${(val / 150) * 100}%` }} />
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] text-slate-500 pt-1">
          <span>Powered safely by InsightHub Framework</span>
          <span>Last sync: Just now</span>
        </div>
      </Card>
    </div>
  );
}
