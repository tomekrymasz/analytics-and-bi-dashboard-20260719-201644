"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Select, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { FileDown, Printer, Clock, Mail, ShieldAlert } from 'lucide-react';

export default function ReportsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [reports, setReports] = useState([
    { id: '101', name: 'Executive Sales Monthly Summary', dashboard: 'Executive Performance Dashboard', format: 'PDF Document', schedule: 'Monthly (1st at 00:00)' },
    { id: '102', name: 'Daily Data Integrity Report', dashboard: 'System Health & Webhook Logs', format: 'CSV Data Sheet', schedule: 'Daily (at 09:00)' },
  ]);

  const [name, setName] = useState('');
  const [format, setFormat] = useState('pdf');
  const [schedule, setSchedule] = useState('monthly');

  const handleCreateReport = () => {
    if (!name) return;
    const newReport = {
      id: Date.now().toString().slice(-3),
      name,
      dashboard: 'Executive Performance Dashboard',
      format: format === 'pdf' ? 'PDF Document' : 'CSV Data Sheet',
      schedule: schedule === 'monthly' ? 'Monthly (1st at 00:00)' : 'Weekly (Mondays)'
    };
    setReports([...reports, newReport]);
    setName('');
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creator */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Printer className="h-4 w-4 text-blue-500" />
              Configure Scheduled Report
            </h3>
            <p className="text-xs text-slate-400">Automate layout conversion directly to static files.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Report Configuration Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sales Weekly PDF Digest" />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Export File Format</label>
              <Select value={format} onChange={(e) => setFormat(e.target.value)}>
                <option value="pdf">Secured PDF Layout</option>
                <option value="csv">Raw Tabulated CSV</option>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Schedule Cadence</label>
              <Select value={schedule} onChange={(e) => setSchedule(e.target.value)}>
                <option value="monthly">Monthly Cron (Every 1st)</option>
                <option value="weekly">Weekly Cron (Every Monday)</option>
              </Select>
            </div>

            <div className="bg-slate-950 p-3 rounded border border-slate-850 space-y-1">
              <p className="text-[11px] text-amber-500 font-semibold flex items-center gap-1">
                <ShieldAlert className="h-3 w-3" />
                No CLI Command Traversal
              </p>
              <p className="text-[9px] text-slate-500 leading-normal">
                PDF conversion parameters are parsed in sandboxed arguments, shielding backend execution from input-based injection vectors.
              </p>
            </div>

            <Button onClick={handleCreateReport} className="w-full text-xs py-2">
              Save Automated Schedule
            </Button>
          </div>
        </Card>

        {/* List of active schedules */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Scheduled Reporting Pipelines</h3>
            
            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Reporting Summary</Th>
                    <Th>Dashboard Source</Th>
                    <Th>File Format</Th>
                    <Th>Scheduled Time</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {reports.map((rep) => (
                    <Tr key={rep.id}>
                      <Td className="font-semibold text-slate-200">{rep.name}</Td>
                      <Td className="text-xs text-slate-400">{rep.dashboard}</Td>
                      <Td>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                          {rep.format}
                        </span>
                      </Td>
                      <Td className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-blue-500" />
                        {rep.schedule}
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
