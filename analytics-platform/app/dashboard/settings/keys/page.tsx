"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Key, Plus, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function ApiKeysPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [keys, setKeys] = useState([
    { id: '1', name: 'Production Backend API Ingestion', prefix: 'ih_live_83f2', created: '10d ago', status: 'Active' },
    { id: '2', name: 'Local Test Development Key', prefix: 'ih_live_20aa', created: '1m ago', status: 'Active' },
  ]);

  const [name, setName] = useState('');
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);

  const handleCreateKey = () => {
    if (!name) return;
    const randomHex = Array.from({length: 24}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const fullKey = `ih_live_${randomHex}`;
    
    setGeneratedKey(fullKey);
    setKeys([...keys, {
      id: Date.now().toString(),
      name,
      prefix: `ih_live_${randomHex.slice(0, 4)}`,
      created: 'Just now',
      status: 'Active'
    }]);
    setName('');
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creator Panel */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              Generate API Key
            </h3>
            <p className="text-xs text-slate-400">Authenticates external ingestion and query builders securely.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Developer Key Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. CI/CD Automated Reporter" />
            </div>

            <Button onClick={handleCreateKey} className="w-full text-xs py-2">
              Construct Security Key
            </Button>

            {generatedKey && (
              <div className="bg-emerald-950/40 border border-emerald-900/60 p-3 rounded-md space-y-2">
                <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Key Generated Safely
                </p>
                <p className="text-[9px] text-slate-400">Please copy this API key now. For your security, we only store encrypted hashes.</p>
                <p className="font-mono text-xs text-slate-100 bg-slate-950 p-2 rounded select-all break-all border border-slate-850">
                  {generatedKey}
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Existing keys list */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Developer Access Tokens</h3>
            
            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Key Identity Name</Th>
                    <Th>Authorization Prefix</Th>
                    <Th>Created Date</Th>
                    <Th>Access Status</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {keys.map((key) => (
                    <Tr key={key.id}>
                      <Td className="font-semibold text-slate-200">{key.name}</Td>
                      <Td className="font-mono text-xs text-blue-400">{key.prefix}••••••••••••••••</Td>
                      <Td className="text-xs text-slate-400">{key.created}</Td>
                      <Td>
                        <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-900/50 px-2 py-0.5 rounded font-bold">
                          {key.status}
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
