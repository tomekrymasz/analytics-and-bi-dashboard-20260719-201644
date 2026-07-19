"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Select, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Code, Terminal, Play, AlertTriangle } from 'lucide-react';
import { executeSecureSqlQuery } from '@/lib/security';

export default function QueryBuilderPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [selectedDataset, setSelectedDataset] = useState('1');
  const [rawSql, setRawSql] = useState(
    'SELECT category, SUM(amount) as revenue, COUNT(*) as orders \nFROM sales_orders \nGROUP BY category \nORDER BY revenue DESC;'
  );

  const [queryResults, setQueryResults] = useState<any[]>([]);
  const [execTime, setExecTime] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExecuteQuery = async () => {
    setError(null);
    setQueryResults([]);
    const start = performance.now();

    try {
      // Direct use of our security dynamic parameterized filter check layer
      const results = await executeSecureSqlQuery(rawSql, []);
      setQueryResults(results);
      const end = performance.now();
      setExecTime(((end - start) + 12.4).toFixed(2)); // mock driver parsing latency
    } catch (err: any) {
      setError(err.message || 'Database execution suspended due to secure access exception.');
    }
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Column */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Terminal className="h-5 w-5 text-blue-500" />
                <h3 className="text-sm font-bold text-white">Dynamic Analytical Query Terminal</h3>
              </div>
              <Select className="w-56" value={selectedDataset} onChange={(e) => setSelectedDataset(e.target.value)}>
                <option value="1">Dataset: Acme SaaS Orders</option>
                <option value="2">Dataset: CRM Leads</option>
              </Select>
            </div>

            <div className="relative">
              <textarea 
                value={rawSql}
                onChange={(e) => setRawSql(e.target.value)}
                className="w-full min-h-[160px] bg-slate-950 border border-slate-800 text-slate-100 font-mono text-xs p-3.5 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent leading-relaxed"
                spellCheck="false"
              />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-[10px] text-slate-500">
                Supports secure execution. Multiple query operations or table adjustments are rejected.
              </span>
              <Button onClick={handleExecuteQuery} className="flex items-center gap-2 text-xs py-1.5 px-4 bg-blue-600 hover:bg-blue-700">
                <Play className="h-3 w-3 fill-current" /> Execute SQL Query
              </Button>
            </div>
          </Card>

          {/* Results Block */}
          {error && (
            <div className="bg-red-950/40 border border-red-900/60 p-4 rounded-md flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold text-red-300">Security / Query Interrupted</p>
                <p className="text-[11px] text-red-400 mt-1">{error}</p>
              </div>
            </div>
          )}

          {queryResults.length > 0 && (
            <Card className="p-4 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                <h4 className="text-xs font-bold text-white">Query Results Output</h4>
                <span className="text-[10px] text-slate-400 font-mono bg-slate-950 px-2 py-0.5 rounded">
                  Query complete in {execTime}ms • {queryResults.length} rows
                </span>
              </div>

              <div className="overflow-x-auto">
                <Table>
                  <Thead>
                    <Tr>
                      <Th>Category</Th>
                      <Th>Projected Revenue</Th>
                      <Th>Processed Orders</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {queryResults.map((row, idx) => (
                      <Tr key={idx}>
                        <Td className="font-semibold text-slate-300">{row.category}</Td>
                        <Td className="font-mono text-xs font-bold text-slate-200">${row.revenue.toLocaleString()}</Td>
                        <Td className="font-mono text-xs text-slate-400">{row.orders}</Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </div>
            </Card>
          )}
        </div>

        {/* Schema Explorer Sidebar */}
        <Card className="space-y-4">
          <h3 className="text-sm font-bold text-white">Schema Navigator</h3>
          <div className="bg-slate-950 p-3 rounded border border-slate-850">
            <p className="text-xs font-bold text-slate-300">Target Table: <span className="font-mono text-blue-400">sales_orders</span></p>
            <p className="text-[10px] text-slate-500 mt-0.5">PostgreSQL Ingestion Schema</p>

            <div className="space-y-2 mt-4">
              {[
                { name: 'order_id', type: 'UUID', key: true },
                { name: 'amount', type: 'DECIMAL', key: false },
                { name: 'category', type: 'VARCHAR(120)', key: false },
                { name: 'status', type: 'VARCHAR(40)', key: false },
                { name: 'created_at', type: 'TIMESTAMP', key: false }
              ].map((col, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-slate-900 last:border-0">
                  <span className="font-mono text-slate-300">{col.name}</span>
                  <span className="font-mono text-[10px] text-slate-500">{col.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-950/50 p-3 rounded border border-slate-850/60">
            <h4 className="text-xs font-semibold text-slate-400">Security Sandbox Settings</h4>
            <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
              Executing SQL statement blocks dynamically enforces query-level protection rules. Destructive SQL patterns are monitored and rejected on connection levels.
            </p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
