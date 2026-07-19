"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card } from '@/components/ui-mock';
import { TrendingUp, Users, Database, ShieldCheck, Clock, Award } from 'lucide-react';

export default function DashboardPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const stats = [
    { name: 'Managed Database Records', value: '125,000', change: '+12.5%', icon: Database, color: 'text-blue-500' },
    { name: 'Active Analytics Users', value: '42', change: '+3 new', icon: Users, color: 'text-emerald-500' },
    { name: 'Platform Success Rate', value: '99.98%', change: 'Cached', icon: ShieldCheck, color: 'text-indigo-500' },
    { name: 'Average Response Latency', value: '18.4ms', change: '-2.4ms', icon: Clock, color: 'text-purple-500' },
  ];

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        {/* Welcome Block */}
        <div className="bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 border border-slate-800 p-6 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Welcome back to InsightHub Overview! <Award className="h-5 w-5 text-blue-500" />
            </h2>
            <p className="text-xs text-slate-400">All data warehouses, active alerts, and BI queries are healthy and operational.</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-xs font-semibold transition-colors">
            Configure Live Trigger
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className="flex items-center justify-between p-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{stat.name}</p>
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/30 border border-emerald-900/40 px-1.5 py-0.5 rounded">
                  {stat.change}
                </span>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color} shrink-0`} />
            </Card>
          ))}
        </div>

        {/* Chart Layout Mock */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Daily Operational Analytical Volume</h3>
                <p className="text-xs text-slate-400">Track dynamic queries handled by our SQL engine</p>
              </div>
              <span className="text-xs text-blue-400 font-mono">Live Sync</span>
            </div>
            
            {/* SVG Visual Chart Mock */}
            <div className="h-64 bg-slate-950/60 border border-slate-850 rounded flex items-end p-4 gap-3">
              {[40, 60, 45, 90, 110, 80, 75, 120, 140, 130, 160, 190].map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div 
                    className="w-full bg-blue-600/70 hover:bg-blue-500 rounded-t transition-all duration-300 cursor-pointer" 
                    style={{ height: `${(val / 200) * 100}%` }} 
                  />
                  <span className="text-[9px] text-slate-500">{idx + 1}h</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-white">Platform System Notifications</h3>
            <div className="space-y-3">
              {[
                { type: 'Success', title: 'Webhook successfully triggered', desc: 'Alert endpoint processed Slack response code 200', time: '12m ago' },
                { type: 'Info', title: 'Data Warehouse Synchronized', desc: 'Weekly indexing successfully computed 125k records', time: '1h ago' },
                { type: 'Warning', title: 'Subscription usage alert', desc: 'Acme team workspace has reached 84% of dynamic queries cap', time: '4h ago' }
              ].map((notif, idx) => (
                <div key={idx} className="p-3 bg-slate-950 rounded border border-slate-850 flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                      notif.type === 'Success' ? 'bg-emerald-950 text-emerald-400 border border-emerald-900' :
                      notif.type === 'Warning' ? 'bg-amber-950 text-amber-400 border border-amber-900' :
                      'bg-slate-800 text-slate-300'
                    }`}>
                      {notif.type}
                    </span>
                    <span className="text-[10px] text-slate-500">{notif.time}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-200 mt-1">{notif.title}</h4>
                  <p className="text-[11px] text-slate-400">{notif.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
