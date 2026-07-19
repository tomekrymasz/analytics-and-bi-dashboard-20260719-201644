"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input } from '@/components/ui-mock';
import { LayoutDashboard, Plus, ExternalLink, Globe, Lock } from 'lucide-react';
import Link from 'next/link';

export default function DashboardsHubPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [dashboards, setDashboards] = useState([
    { id: 'ex-101', name: 'Executive Performance Dashboard', desc: 'Acme SaaS revenue, daily metrics, and performance analytics.', isPublic: true },
    { id: 'hr-102', name: 'System Health & Ingestion Pipeline', desc: 'Real-time database records and webhook monitoring logs.', isPublic: false },
  ]);

  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const handleCreate = () => {
    if (!name) return;
    const newDash = {
      id: `dash-${Date.now().toString().slice(-4)}`,
      name,
      desc,
      isPublic
    };
    setDashboards([...dashboards, newDash]);
    setName('');
    setDesc('');
    setIsPublic(false);
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creator Panel */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              Build Interactive Dashboard
            </h3>
            <p className="text-xs text-slate-400">Combine layout graphics into a unified metric view.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Dashboard Title</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sales Performance Q3" />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Short Description</label>
              <Input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="e.g. Acme SaaS revenue metrics" />
            </div>

            <div className="flex items-center gap-2 py-1">
              <input 
                type="checkbox" 
                id="isPublic" 
                checked={isPublic} 
                onChange={(e) => setIsPublic(e.target.checked)}
                className="rounded bg-slate-950 border-slate-800" 
              />
              <label htmlFor="isPublic" className="text-xs text-slate-300">
                Permit Public Sharing View (Unauthenticated)
              </label>
            </div>

            <Button onClick={handleCreate} className="w-full text-xs py-2">
              Construct Dashboard Grid
            </Button>
          </div>
        </Card>

        {/* Existing Dashboards list */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-4">
            <h3 className="text-sm font-bold text-white">Active Operational Dashboards</h3>
            
            <div className="space-y-3">
              {dashboards.map((dash) => (
                <div key={dash.id} className="p-4 bg-slate-950 rounded border border-slate-850 hover:border-slate-800 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <LayoutDashboard className="h-4 w-4 text-blue-500 shrink-0" />
                      <h4 className="text-xs font-bold text-white">{dash.name}</h4>
                      {dash.isPublic ? (
                        <span className="text-[9px] bg-emerald-950 text-emerald-400 border border-emerald-900 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                          <Globe className="h-2.5 w-2.5" /> Public View Enabled
                        </span>
                      ) : (
                        <span className="text-[9px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded font-bold flex items-center gap-1">
                          <Lock className="h-2.5 w-2.5" /> Private Team Work
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 max-w-lg leading-relaxed">{dash.desc}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link href={`/share/${dash.id}`}>
                      <Button variant="outline" className="text-xs py-1 px-3 flex items-center gap-1.5">
                        <ExternalLink className="h-3 w-3" /> View Shared Link
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
