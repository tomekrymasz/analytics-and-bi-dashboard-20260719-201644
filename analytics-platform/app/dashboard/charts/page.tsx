"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Select } from '@/components/ui-mock';
import { BarChart3, PieChart, LineChart, Table, Plus, Star } from 'lucide-react';

export default function ChartsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [charts, setCharts] = useState([
    { id: '1', name: 'Revenue Distribution by Category', type: 'bar', query: 'Weekly Sales Revenue' },
    { id: '2', name: 'Active Orders Trend Q3', type: 'line', query: 'Daily Checkout Analytics' },
    { id: '3', name: 'Leads Pipeline Conversion', type: 'pie', query: 'Marketing Funnel' },
  ]);

  const [name, setName] = useState('');
  const [type, setType] = useState('bar');

  const handleCreateChart = () => {
    if (!name) return;
    const newChart = {
      id: Date.now().toString(),
      name,
      type,
      query: 'Weekly Sales Revenue'
    };
    setCharts([...charts, newChart]);
    setName('');
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Form */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              Build Metrics Chart
            </h3>
            <p className="text-xs text-slate-400">Bind dynamic SQL query results into visuals.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Chart Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sales Category Allocation" />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Visualization Type</label>
              <Select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="bar">Bar Chart</option>
                <option value="line">Line Chart</option>
                <option value="pie">Pie Chart</option>
                <option value="table">Table Layout</option>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Target SQL Query Binder</label>
              <Select>
                <option value="1">Query: Weekly Sales and Category Revenue</option>
                <option value="2">Query: Marketing Funnel Leads</option>
              </Select>
            </div>

            <Button onClick={handleCreateChart} className="w-full text-xs py-2">
              Generate Graphic View
            </Button>
          </div>
        </Card>

        {/* Catalog of visual charts */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Configured Analytics Graphics</h3>
            <p className="text-xs text-slate-400">Bind metrics instantly to public sharing panels and embeds.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {charts.map((chart) => (
                <div key={chart.id} className="p-4 bg-slate-950 rounded border border-slate-850 hover:border-slate-700 transition-colors space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 text-blue-400 fill-current" />
                        {chart.name}
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-0.5">Source Query: {chart.query}</p>
                    </div>
                    <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                      {chart.type}
                    </span>
                  </div>

                  {/* Render Mock Preview Box */}
                  <div className="h-28 bg-slate-900/40 rounded flex items-center justify-center border border-slate-900">
                    {chart.type === 'bar' && <BarChart3 className="h-10 w-10 text-blue-500/80" />}
                    {chart.type === 'pie' && <PieChart className="h-10 w-10 text-indigo-500/80" />}
                    {chart.type === 'line' && <LineChart className="h-10 w-10 text-purple-500/80" />}
                    {chart.type === 'table' && <Table className="h-10 w-10 text-emerald-500/80" />}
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
