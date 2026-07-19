"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button, Input } from '@/components/ui-mock';
import { Users, Plus, ShieldAlert } from 'lucide-react';

export default function TeamsSettingsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [teamName, setTeamName] = useState('Acme Analytics Corp');
  const [slug, setSlug] = useState('acme-analytics');

  return (
    <DashboardLayout user={user}>
      <div className="max-w-3xl space-y-6">
        <Card className="space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="h-5 w-5 text-blue-500" />
              Workspace Properties
            </h3>
            <p className="text-xs text-slate-400">Configure global configurations for multi-tenant isolation layers.</p>
          </div>

          <div className="space-y-3.5">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Workspace Team Name</label>
              <Input value={teamName} onChange={(e) => setTeamName(e.target.value)} />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Workspace Unique Identifier / Slug</label>
              <Input value={slug} onChange={(e) => setSlug(e.target.value)} />
              <p className="text-[10px] text-slate-500 mt-1">
                Used to secure API links and dashboard workspaces: <span className="font-mono text-slate-300">https://insighthub.io/team/{slug}</span>
              </p>
            </div>

            <Button className="text-xs py-2 px-6">
              Update Workspace properties
            </Button>
          </div>
        </Card>

        <Card className="border border-red-900/40 bg-red-950/10 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-500" />
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Workspace Deletion Hazard</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Removing this workspace will irreversibly delete all linked datasets, database replication endpoints, and webhook pipelines. This process cannot be reversed.
          </p>
          <Button variant="destructive" className="text-xs py-2">
            Decommission Entire Workspace
          </Button>
        </Card>
      </div>
    </DashboardLayout>
  );
}
