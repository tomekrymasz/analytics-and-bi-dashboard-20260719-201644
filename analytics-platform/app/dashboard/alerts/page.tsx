"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Select, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Bell, Plus, ShieldCheck, Mail, Sparkles } from 'lucide-react';

export default function AlertsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [alerts, setAlerts] = useState([
    { id: '1', name: 'Extreme SaaS Order Trigger', metric: 'SaaS Orders', condition: 'Greater Than', value: '10,000', channel: 'Email' },
    { id: '2', name: 'CRM Pipeline Dropout Alert', metric: 'Active Leads Count', condition: 'Less Than', value: '1,000', channel: 'Slack Webhook' },
  ]);

  const [name, setName] = useState('');
  const [metric, setMetric] = useState('sales');
  const [value, setValue] = useState('');

  const handleCreateAlert = () => {
    if (!name || !value) return;
    const newAlert = {
      id: Date.now().toString(),
      name,
      metric: metric === 'sales' ? 'SaaS Orders' : 'Active Leads Count',
      condition: 'Greater Than',
      value,
      channel: 'Email'
    };
    setAlerts([...alerts, newAlert]);
    setName('');
    setValue('');
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creator panel */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              Configure Active Alert
            </h3>
            <p className="text-xs text-slate-400">Trigger automatic alerts upon system-level anomalies.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Alert Identifier Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sales Drop Indicator" />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Trigger Target Metric</label>
              <Select value={metric} onChange={(e) => setMetric(e.target.value)}>
                <option value="sales">Weekly Sales Volume</option>
                <option value="leads">CRM Leads Pipeline</option>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Threshold Numeric Value</label>
              <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="e.g. 10000" />
            </div>

            <Button onClick={handleCreateAlert} className="w-full text-xs py-2">
              Commit Alert Monitor
            </Button>
          </div>
        </Card>

        {/* List Grid */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Active Operational Alerts</h3>
            
            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Alert Identity</Th>
                    <Th>Monitored Metric</Th>
                    <Th>Trigger Condition</Th>
                    <Th>Dispatch Target</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {alerts.map((al) => (
                    <Tr key={al.id}>
                      <Td className="font-semibold text-slate-200 flex items-center gap-2">
                        <Bell className="h-4 w-4 text-blue-500" />
                        {al.name}
                      </Td>
                      <Td className="text-xs text-slate-400">{al.metric}</Td>
                      <Td className="text-xs text-slate-300 font-mono">
                        {al.condition} <span className="font-bold text-white">{al.value}</span>
                      </Td>
                      <Td>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-slate-950 border border-slate-850 text-slate-300">
                          {al.channel}
                        </span>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
