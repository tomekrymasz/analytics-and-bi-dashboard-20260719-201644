"use client";

import React from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Button } from '@/components/ui-mock';
import { CreditCard, CheckCircle, Award } from 'lucide-react';

export default function BillingSettingsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  return (
    <DashboardLayout user={user}>
      <div className="max-w-4xl space-y-6">
        {/* Tier status */}
        <div className="bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 border border-slate-800 p-6 rounded-lg flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              Active Tier: Enterprise PRO <Award className="h-4 w-4 text-blue-500" />
            </h3>
            <p className="text-xs text-slate-400">Workspace billed annually. Next automatic charge: June 15, 2027.</p>
          </div>
          <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-900/40 px-3 py-1 rounded font-semibold">
            Status: Active & Valid
          </span>
        </div>

        {/* Pricing Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="space-y-4 border border-blue-900/40 bg-slate-900/40">
            <div>
              <span className="bg-blue-950 border border-blue-900 text-blue-400 text-[9px] px-2 py-0.5 rounded font-black tracking-widest uppercase">
                Active Tier Plan
              </span>
              <h4 className="text-xl font-bold text-white mt-2">Professional SaaS Package</h4>
              <p className="text-slate-400 text-xs">For teams needing robust multi-tenant security layers.</p>
            </div>

            <p className="text-3xl font-black text-white">$249 <span className="text-xs text-slate-500 font-medium">/ month</span></p>

            <ul className="space-y-2 pt-2">
              {[
                'Unlimited Database Ingestors',
                'Up to 100,000 queries per second',
                'Advanced Command argument escaping PDF exports',
                'Secured API & Webhook Dispatch pipelines',
              ].map((feat, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle className="h-3.5 w-3.5 text-blue-500" />
                  {feat}
                </li>
              ))}
            </ul>

            <Button className="w-full text-xs py-2" disabled>
              Managed by Workspace Owner
            </Button>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-indigo-400" />
              Saved Payment Methods
            </h3>
            
            <div className="p-4 bg-slate-950 rounded border border-slate-850 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-bold text-white">Corporate VISA •••• 4242</p>
                <p className="text-[10px] text-slate-500">Expires 12/2028</p>
              </div>
              <span className="text-[9px] bg-slate-800 border border-slate-700 text-slate-300 px-2 py-0.5 rounded font-bold">
                Default Card
              </span>
            </div>

            <Button variant="outline" className="w-full text-xs py-2">
              Update Billing Details
            </Button>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
