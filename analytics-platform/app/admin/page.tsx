"use client";

import React from 'react';
import { Card, Button, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Award, ShieldAlert, Cpu, Database, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminPanelPage() {
  const auditLogs = [
    { time: '2026-07-19 13:02:44', user: 'admin@insighthub.io', action: 'API_KEY_ROTATED', target: 'CI/CD Key', status: 'Success' },
    { time: '2026-07-19 12:45:12', user: 'admin@insighthub.io', action: 'SQL_QUERY_EXECUTED', target: 'Acme SaaS Orders', status: 'Success' },
    { time: '2026-07-19 11:20:10', user: 'user@insighthub.io', action: 'DATASET_CSV_INGEST', target: 'Ad Spend Sheet', status: 'Success' },
    { time: '2026-07-19 09:12:00', user: 'system_cron', action: 'PDF_REPORT_DISPATCH', target: 'Weekly Digest', status: 'Success' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="h-16 px-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-blue-500" />
          <span className="font-extrabold text-lg tracking-wider text-white">InsightHub System Administration</span>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="text-xs">Return to Workspace</Button>
        </Link>
      </header>

      <main className="flex-1 p-8 space-y-6 max-w-7xl mx-auto w-full">
        <div className="bg-red-950/20 border border-red-900/60 p-5 rounded-lg flex items-start gap-3.5">
          <ShieldAlert className="h-6 w-6 text-red-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-red-300 uppercase tracking-widest">Confidential System Operations Layer</h2>
            <p className="text-xs text-red-400 leading-relaxed mt-1">
              You are accessing global administrator logs. System executions and connection variables are logged under security isolation standards.
            </p>
          </div>
        </div>

        {/* System metrics row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Database Replica Latency</p>
              <p className="text-2xl font-black text-white">0.42 ms</p>
            </div>
            <Database className="h-8 w-8 text-blue-500" />
          </Card>
          <Card className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Cached Query Rows</p>
              <p className="text-2xl font-black text-white">14.2 Million</p>
            </div>
            <Cpu className="h-8 w-8 text-indigo-500" />
          </Card>
          <Card className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active System Alarms</p>
              <p className="text-2xl font-black text-white">0 Healthy</p>
            </div>
            <AlertCircle className="h-8 w-8 text-emerald-500" />
          </Card>
        </div>

        {/* Audit Logs Table */}
        <Card className="p-5 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Global System Access Audit Trail</h3>
          
          <div className="overflow-x-auto">
            <Table>
              <Thead>
                <Tr>
                  <Th>System Timestamp</Th>
                  <Th>Authenticated Operator</Th>
                  <Th>Operation Triggered</Th>
                  <Th>Target Resource</Th>
                  <Th>Execution Code</Th>
                </Tr>
              </Thead>
              <Tbody>
                {auditLogs.map((log, idx) => (
                  <Tr key={idx}>
                    <Td className="font-mono text-xs text-slate-400">{log.time}</Td>
                    <Td className="text-xs text-slate-300 font-semibold">{log.user}</Td>
                    <Td>
                      <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-950 border border-slate-800 text-blue-400 px-2 py-0.5 rounded">
                        {log.action}
                      </span>
                    </Td>
                    <Td className="text-xs text-slate-400">{log.target}</Td>
                    <Td>
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/40">
                        {log.status}
                      </span>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </div>
        </Card>
      </main>
    </div>
  );
}
