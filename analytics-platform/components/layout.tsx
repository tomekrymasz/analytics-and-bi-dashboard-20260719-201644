"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Database, BarChart3, Bell, Key, Webhook, 
  Settings, ShieldAlert, LogOut, Code, Users, CreditCard, 
  Layers, ChevronDown, CheckCircle, Award
} from 'lucide-react';

interface SidebarProps {
  userName?: string;
  userRole?: string;
}

export const DashboardLayout: React.FC<{ children: React.ReactNode; user?: { name: string; email: string; role: string } }> = ({ children, user }) => {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
    { name: 'Data Sources', icon: Database, href: '/dashboard/sources' },
    { name: 'Datasets', icon: Layers, href: '/dashboard/datasets' },
    { name: 'Query Builder', icon: Code, href: '/dashboard/query' },
    { name: 'Charts Manager', icon: BarChart3, href: '/dashboard/charts' },
    { name: 'Dashboards Hub', icon: LayoutDashboard, href: '/dashboard/dashboards' },
    { name: 'Generated Reports', icon: CheckCircle, href: '/dashboard/reports' },
    { name: 'Scheduled Alerts', icon: Bell, href: '/dashboard/alerts' },
  ];

  const settingsItems = [
    { name: 'Team Settings', icon: Users, href: '/dashboard/settings/teams' },
    { name: 'User Directory', icon: Settings, href: '/dashboard/settings/users' },
    { name: 'Billing', icon: CreditCard, href: '/dashboard/settings/billing' },
    { name: 'API Keys', icon: Key, href: '/dashboard/settings/keys' },
    { name: 'Webhooks', icon: Webhook, href: '/dashboard/settings/webhooks' },
    { name: 'Integrations', icon: Layers, href: '/dashboard/settings/integrations' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Header */}
          <div className="h-16 px-6 border-b border-slate-800 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Award className="h-6 w-6 text-blue-500" />
              <span className="font-bold text-lg tracking-wider text-white">InsightHub</span>
            </Link>
          </div>

          {/* Workspace Selection */}
          <div className="px-4 py-3 border-b border-slate-800">
            <div className="bg-slate-950 p-2.5 rounded-md flex items-center justify-between text-xs cursor-pointer hover:bg-slate-900 transition-colors">
              <div className="flex flex-col">
                <span className="text-slate-400">Current Workspace</span>
                <span className="font-semibold text-slate-200">Acme Analytics Corp</span>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-500" />
            </div>
          </div>

          {/* Nav Items */}
          <nav className="p-4 space-y-1">
            <p className="px-2 pb-2 text-[10px] font-semibold text-slate-500 tracking-wider uppercase">Analytics Engine</p>
            {menuItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.name}
                </Link>
              );
            })}

            <p className="px-2 pt-4 pb-2 text-[10px] font-semibold text-slate-500 tracking-wider uppercase">Configuration</p>
            {settingsItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link 
                  key={item.href} 
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info & sign out */}
        <div className="p-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-slate-800 flex items-center justify-center font-bold text-blue-500 border border-slate-700">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-white truncate">{user?.name || 'Jane Doe'}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">{user?.role || 'MEMBER'}</span>
            </div>
          </div>
          <Link 
            href="/login" 
            className="flex items-center gap-2 text-xs font-medium text-red-400 hover:text-red-300 transition-colors w-full px-2"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out of Hub
          </Link>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 px-6 border-b border-slate-800 flex items-center justify-between bg-slate-900 shrink-0">
          <h1 className="text-md font-semibold text-white tracking-wide">
            {pathname === '/dashboard' && 'Workspace Dashboard'}
            {pathname.includes('/sources') && 'Integrations & Connections'}
            {pathname.includes('/datasets') && 'Managed Warehouse Datasets'}
            {pathname.includes('/query') && 'SQL Query Analytics Engine'}
            {pathname.includes('/charts') && 'Visual Chart Editor'}
            {pathname.includes('/dashboards') && 'Insight Dashboards'}
            {pathname.includes('/reports') && 'Automated & Scheduled PDF Reports'}
            {pathname.includes('/alerts') && 'Triggered Metrics Alerts'}
            {pathname.includes('/settings/users') && 'Workspace User Registry'}
            {pathname.includes('/settings/teams') && 'Team workspaces'}
            {pathname.includes('/settings/billing') && 'Invoicing & Plan Limits'}
            {pathname.includes('/settings/keys') && 'Developer Access Keys'}
            {pathname.includes('/settings/webhooks') && 'Outgoing Webhook Subscriptions'}
            {pathname.includes('/settings/integrations') && 'Third-Party Native Connections'}
          </h1>
          <div className="flex items-center gap-3">
            <Link 
              href="/gallery" 
              className="px-3 py-1.5 rounded bg-slate-800 border border-slate-700 text-xs font-medium text-slate-300 hover:bg-slate-700 transition-colors"
            >
              Public Gallery
            </Link>
            <span className="text-xs text-slate-400 border border-emerald-900 bg-emerald-950/40 text-emerald-400 px-2.5 py-1 rounded">
              PRO Tier Plan
            </span>
          </div>
        </header>
        <div className="flex-1 p-6 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
