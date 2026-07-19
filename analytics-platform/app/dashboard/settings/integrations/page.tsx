"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button } from '@/components/ui-mock';
import { Database, Slack, Layers, Award, CheckCircle } from 'lucide-react';

export default function IntegrationsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        <Card className="p-4 space-y-3">
          <h3 className="text-sm font-bold text-white">Native Third-Party Connections</h3>
          <p className="text-xs text-slate-400">Safely link operational apps into InsightHub analytical schemas.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3">
            {[
              { name: 'Amazon Redshift Connector', desc: 'Secure high-performance query execution and cache indexing.', icon: Database, connected: true },
              { name: 'Slack Messaging Pipeline', desc: 'Output triggered alerts directly into shared Slack rooms.', icon: Slack, connected: true },
              { name: 'Google BigQuery Integration', desc: 'Map datasets safely on Google Analytics properties.', icon: Layers, connected: false }
            ].map((integ, idx) => (
              <div key={idx} className="p-5 bg-slate-950 rounded border border-slate-850 hover:border-slate-800 transition-colors flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="h-10 w-10 bg-slate-900 border border-slate-800 rounded flex items-center justify-center">
                    <integ.icon className="h-5 w-5 text-blue-400" />
                  </div>
                  <h4 className="text-xs font-bold text-white">{integ.name}</h4>
                  <p className="text-xs text-slate-400 leading-normal">{integ.desc}</p>
                </div>

                <div className="pt-2">
                  {integ.connected ? (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/20 px-2.5 py-1 rounded border border-emerald-900/40 w-full justify-center font-bold">
                      <CheckCircle className="h-3.5 w-3.5" /> Verified Connected
                    </span>
                  ) : (
                    <Button variant="outline" className="w-full text-xs py-1.5">
                      Configure Integration
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
