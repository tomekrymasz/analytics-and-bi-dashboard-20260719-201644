"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Select, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Database, Plus, Shield, CheckCircle } from 'lucide-react';

export default function DataSourcesPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };
  
  const [sources, setSources] = useState([
    { id: '1', name: 'Production Analytical Replica', type: 'postgres', host: 'db-replica.acme.internal', database: 'prod_sales' },
    { id: '2', name: 'Customer Ingestion Warehouse', type: 'mysql', host: 'customer-db.acme.internal', database: 'crm_records' },
  ]);

  const [name, setName] = useState('');
  const [type, setType] = useState('postgres');
  const [host, setHost] = useState('');
  const [database, setDatabase] = useState('');

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !host) return;

    const newSource = {
      id: Date.now().toString(),
      name,
      type,
      host,
      database
    };

    setSources([...sources, newSource]);
    setName('');
    setHost('');
    setDatabase('');
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              Add Connection Source
            </h3>
            <p className="text-xs text-slate-400">Configure connection strings to databases.</p>
          </div>

          <form onSubmit={handleAddSource} className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Source Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Acme Read-Only Postgres" required />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Database System Type</label>
              <Select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="postgres">PostgreSQL</option>
                <option value="mysql">MySQL Engine</option>
                <option value="clickhouse">ClickHouse DB</option>
                <option value="csv">Raw S3 CSV File Link</option>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Endpoint Host Address</label>
              <Input value={host} onChange={(e) => setHost(e.target.value)} placeholder="e.g. pg-prod.internal.cloud.net" required />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Target Database Name</label>
              <Input value={database} onChange={(e) => setDatabase(e.target.value)} placeholder="e.g. main_warehouse_replica" />
            </div>

            <div className="bg-slate-950 p-3 rounded border border-slate-850 space-y-1">
              <p className="text-[11px] text-indigo-400 font-semibold flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Connection Safety Isolated
              </p>
              <p className="text-[9px] text-slate-500 leading-normal">
                Credentials are automatically encrypted using AES-256-GCM. We never store database write password details.
              </p>
            </div>

            <Button type="submit" className="w-full text-xs py-2">
              Establish Connection
            </Button>
          </form>
        </Card>

        {/* List Column */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-sm font-bold text-white">Active Warehouse Data Connections</h3>
                <p className="text-xs text-slate-400">Available sources for building custom query datasets.</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Warehouse Source</Th>
                    <Th>DB Platform</Th>
                    <Th>Connection URL</Th>
                    <Th>Secure SSL Status</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {sources.map((src) => (
                    <Tr key={src.id}>
                      <Td className="font-semibold text-slate-200">{src.name}</Td>
                      <Td>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-300">
                          {src.type}
                        </span>
                      </Td>
                      <Td className="font-mono text-xs text-slate-400">{src.host}</Td>
                      <Td>
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/40 font-medium">
                          <CheckCircle className="h-3 w-3 text-emerald-500" />
                          Encrypted SSL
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
