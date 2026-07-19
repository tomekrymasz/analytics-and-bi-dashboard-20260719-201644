"use client";

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, Table, Thead, Tbody, Tr, Th, Td, Button } from '@/components/ui-mock';
import { ShieldCheck, UserCheck, ShieldAlert } from 'lucide-react';

export default function UsersSettingsPage() {
  const user = { name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN' };

  const [members, setMembers] = useState([
    { id: '1', name: 'System Admin', email: 'admin@insighthub.io', role: 'ADMIN', status: 'active' },
    { id: '2', name: 'Jane Doe', email: 'user@insighthub.io', role: 'MEMBER', status: 'active' },
    { id: '3', name: 'External Auditor', email: 'auditor@insighthub.io', role: 'VIEWER', status: 'active' },
  ]);

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        <Card className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-white">Workspace User Directory</h3>
              <p className="text-xs text-slate-400">View and manage roles and platform authorization scopes.</p>
            </div>
            <Button className="text-xs">Invite Team Member</Button>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <Thead>
                <Tr>
                  <Th>Account Identifier</Th>
                  <Th>Email Address</Th>
                  <Th>Assigned Role</Th>
                  <Th>Access Status</Th>
                </Tr>
              </Thead>
              <Tbody>
                {members.map((member) => (
                  <Tr key={member.id}>
                    <Td className="font-semibold text-slate-200">{member.name}</Td>
                    <Td className="font-mono text-xs text-slate-400">{member.email}</Td>
                    <Td>
                      <span className={`text-[10px] uppercase font-black tracking-widest px-2 py-0.5 rounded ${
                        member.role === 'ADMIN' ? 'bg-red-950 text-red-400 border border-red-900' :
                        member.role === 'MEMBER' ? 'bg-blue-950 text-blue-400 border border-blue-900' :
                        'bg-slate-800 text-slate-300'
                      }`}>
                        {member.role}
                      </span>
                    </Td>
                    <Td>
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/40">
                        <UserCheck className="h-3.5 w-3.5 text-emerald-500" />
                        Active Profile
                      </span>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
