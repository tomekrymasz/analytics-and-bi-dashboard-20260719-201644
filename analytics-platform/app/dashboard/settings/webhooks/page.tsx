"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input, Table, Thead, Tbody, Tr, Th, Td } from '@/components/ui-mock';
import { Webhook, Plus, ShieldCheck, AlertTriangle } from 'lucide-react';
import { validateWebhookEndpoint } from '@/lib/security';

export default function WebhooksPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [webhooks, setWebhooks] = useState([
    { id: '1', name: 'Slack Alerts Hook', url: 'https://hooks.slack.com/services/T00/B00/X00', status: 'Active' },
  ]);

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAddWebhook = async () => {
    if (!name || !url) return;
    setError(null);

    // Dynamic execution of our safety resolver checks
    const isValid = await validateWebhookEndpoint(url);
    if (!isValid) {
      setError('SSRF Blocked: Resolving hostname target was rejected (Local IPs or Cloud Metadata endpoints).');
      return;
    }

    setWebhooks([...webhooks, {
      id: Date.now().toString(),
      name,
      url,
      status: 'Active'
    }]);
    setName('');
    setUrl('');
  };

  return (
    <DashboardLayout user={user}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Creator panel */}
        <Card className="lg:col-span-1 space-y-4 h-fit">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-blue-500" />
              Register Outgoing Webhook
            </h3>
            <p className="text-xs text-slate-400">Transmit payload metrics instantly on system events.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Webhook Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Acme Web Server Hook" />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Destination URL Endpoint</label>
              <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.yourdomain.com/hooks" />
            </div>

            {error && (
              <div className="bg-red-950/40 border border-red-900/60 p-3 rounded text-xs text-red-400 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <Button onClick={handleAddWebhook} className="w-full text-xs py-2">
              Establish Outgoing Webhook
            </Button>
          </div>
        </Card>

        {/* Existing webhooks list */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Registered Webhook Target Integrations</h3>
            
            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Webhook Identity</Th>
                    <Th>Endpoint URL</Th>
                    <Th>Delivery Status</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {webhooks.map((wh) => (
                    <Tr key={wh.id}>
                      <Td className="font-semibold text-slate-200 flex items-center gap-2">
                        <Webhook className="h-4 w-4 text-blue-500" />
                        {wh.name}
                      </Td>
                      <Td className="font-mono text-xs text-slate-400 max-w-xs truncate">{wh.url}</Td>
                      <Td>
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/40 font-semibold">
                          <ShieldCheck className="h-3 w-3 text-emerald-500" /> Active Endpoint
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
