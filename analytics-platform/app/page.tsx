import React from 'react';
import Link from 'next/link';
import { Award, Shield, Check, Terminal, TrendingUp, Cpu, Lock } from 'lucide-react';
import { Button } from '@/components/ui-mock';

export default function LandingPage() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      {/* Navbar */}
      <header className="border-b border-slate-900 max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-blue-500" />
          <span className="font-bold text-lg tracking-wider text-white">InsightHub</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/gallery" className="text-sm font-medium text-slate-400 hover:text-slate-100 transition-colors">
            Gallery
          </Link>
          <Link href="/login">
            <Button variant="outline" className="text-xs">Sign In</Button>
          </Link>
          <Link href="/signup">
            <Button className="text-xs">Start Free Trial</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center space-y-6">
        <span className="bg-blue-950/60 border border-blue-900 text-blue-400 text-xs px-3.5 py-1.5 rounded-full font-semibold tracking-wider uppercase">
          Meet InsightHub Enterprise
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
          Secure, Lightning Fast <br />
          <span className="text-blue-500">Business Intelligence & Reporting</span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Unify your Postgres data warehouses, construct parameterized analytics queries safely, auto-build beautiful metric dashboards, and generate audited PDF reports on absolute schedule.
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Link href="/signup">
            <Button className="px-8 py-3 text-base">Get Started for Free</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" className="px-8 py-3 text-base">Request Demo</Button>
          </Link>
        </div>
      </section>

      {/* Core Features Cards */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-900/60 border border-slate-900 p-6 rounded-xl hover:border-slate-800 transition-colors space-y-4">
          <div className="h-10 w-10 rounded bg-blue-950/60 border border-blue-900 flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-blue-500" />
          </div>
          <h3 className="text-lg font-bold text-white">Dynamic Analytical Queries</h3>
          <p className="text-slate-400 text-sm">
            Execute complex SQL queries on our distributed cache layer. Get response latencies of less than 20ms.
          </p>
        </div>
        <div className="bg-slate-900/60 border border-slate-900 p-6 rounded-xl hover:border-slate-800 transition-colors space-y-4">
          <div className="h-10 w-10 rounded bg-indigo-950/60 border border-indigo-900 flex items-center justify-center">
            <Shield className="h-5 w-5 text-indigo-500" />
          </div>
          <h3 className="text-lg font-bold text-white">Enterprise Security First</h3>
          <p className="text-slate-400 text-sm">
            Zero threat profiles: parameter isolation patterns protect dashboards against injection and external SSRF probes.
          </p>
        </div>
        <div className="bg-slate-900/60 border border-slate-900 p-6 rounded-xl hover:border-slate-800 transition-colors space-y-4">
          <div className="h-10 w-10 rounded bg-emerald-950/60 border border-emerald-900 flex items-center justify-center">
            <Terminal className="h-5 w-5 text-emerald-500" />
          </div>
          <h3 className="text-lg font-bold text-white">Automated Webhooks & APIs</h3>
          <p className="text-slate-400 text-sm">
            Integrate systems using developer API keys, secure outgoing alerts, and native system triggers.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <footer className="border-t border-slate-900 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4">
          <div className="flex items-center gap-2 text-slate-400 font-semibold">
            <Award className="h-4 w-4 text-blue-500" />
            <span>InsightHub © 2026. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">System Status</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
