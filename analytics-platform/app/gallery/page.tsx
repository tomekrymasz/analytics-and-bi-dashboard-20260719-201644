import React from 'react';
import Link from 'next/link';
import { Award, LayoutDashboard, Eye, Globe } from 'lucide-react';
import { Card, Button } from '@/components/ui-mock';

export default function PublicGalleryPage() {
  const galleries = [
    { id: 'ex-101', name: 'Executive Revenue Performance', desc: 'Unified dashboard measuring SaaS revenue expansion and sales conversion rate metrics.', views: '2,401' },
    { id: 'mkt-103', name: 'Marketing Ad Campaigns and CRM Pipelines', desc: 'Visual tracker charting acquisition efficiency across primary ad networks.', views: '840' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="h-16 px-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-blue-500" />
          <span className="font-extrabold text-lg tracking-wider text-white">InsightHub Public Gallery</span>
        </div>
        <Link href="/">
          <Button variant="outline" className="text-xs">Return Home</Button>
        </Link>
      </header>

      <main className="flex-1 p-8 max-w-5xl mx-auto w-full space-y-6">
        <div className="space-y-1 text-center py-4">
          <h2 className="text-2xl font-bold text-white">Discover Public Metrics Dashboards</h2>
          <p className="text-xs text-slate-400">Secure analytics panels shared by the community.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {galleries.map((gal) => (
            <Card key={gal.id} className="p-6 space-y-4 hover:border-slate-700 transition-colors flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-blue-400 text-xs font-semibold">
                  <Globe className="h-4 w-4" />
                  <span>Publicly Shared Dashboard</span>
                </div>
                <h3 className="text-md font-bold text-white">{gal.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{gal.desc}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-850">
                <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                  <Eye className="h-3.5 w-3.5" /> {gal.views} views
                </span>
                <Link href={`/share/${gal.id}`}>
                  <Button className="text-xs py-1 px-4 flex items-center gap-1.5">
                    Explore Analytics Dashboard
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
