"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Layers, FileSpreadsheet, Upload, RefreshCw } from 'lucide-react';

export default function DatasetsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [datasets, setDatasets] = useState([
    { id: '1', name: 'Acme SaaS Orders', source: 'Production Read-Only Postgres', records: 125000, updated: '10m ago' },
    { id: '2', name: 'CRM Active Leads', source: 'Customer Ingestion Warehouse', records: 18450, updated: '1h ago' },
    { id: '3', name: 'Raw Marketing Ad Spend (CSV)', source: 'Uploaded Dataset File', records: 5410, updated: 'Just now' },
  ]);

  const [newName, setNewName] = useState('');
  const [fileInput, setFileInput] = useState<File | null>(null);

  const handleFileUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    const newDataset = {
      id: Date.now().toString(),
      name: newName,
      source: 'Uploaded Dataset File',
      records: Math.floor(Math.random() * 10000) + 120,
      updated: 'Just now',
    };

    setDatasets([newDataset, ...datasets]);
    setNewName('');
    setFileInput(null);
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connection/Uploader Card */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Upload className="h-4 w-4 text-blue-500" />
              Upload XML / CSV Dataset
            </h3>
            <p className="text-xs text-slate-400">Directly ingest CSV sheets or formatted layouts.</p>
          </div>

          <form onSubmit={handleFileUpload} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Dataset Label Name</label>
              <Input 
                value={newName} 
                onChange={(e) => setNewName(e.target.value)} 
                placeholder="e.g. Sales Q3 Marketing Ad Spend" 
                required 
              />
            </div>

            <div className="border border-dashed border-slate-800 bg-slate-950/40 p-5 rounded text-center cursor-pointer hover:border-slate-700 transition-colors">
              <FileSpreadsheet className="h-8 w-8 text-slate-500 mx-auto mb-2" />
              <p className="text-xs text-slate-300">Click or Drag dataset file here to upload</p>
              <p className="text-[10px] text-slate-500 mt-1">Accepts UTF-8 encoded files (.csv, .xml) up to 25MB</p>
            </div>

            <Button type="submit" className="w-full text-xs py-2.5">
              Securely Ingest & Parse Dataset
            </Button>
          </form>
        </Card>

        {/* Datasets Table */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">Active Warehouse Datasets</h3>
                <p className="text-xs text-slate-400">Catalog of available datasets optimized for high-performance indexing.</p>
              </div>
              <Button variant="outline" className="text-xs p-1.5 flex items-center gap-1.5">
                <RefreshCw className="h-3 w-3" /> Sync All
              </Button>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Dataset Identity</Th>
                    <Th>Data Source Location</Th>
                    <Th>Indexed Records</Th>
                    <Th>Last Processed</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {datasets.map((dataset) => (
                    <Tr key={dataset.id}>
                      <Td className="font-semibold text-slate-200 flex items-center gap-2">
                        <Layers className="h-4 w-4 text-blue-500" />
                        {dataset.name}
                      </Td>
                      <Td className="text-xs text-slate-400">{dataset.source}</Td>
                      <Td className="font-mono text-xs font-bold text-slate-300">{dataset.records.toLocaleString()}</Td>
                      <Td className="text-xs text-slate-400">{dataset.updated}</Td>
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
