"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Award, Lock, Mail, User, ShieldCheck } from 'lucide-react';
import { Button, Card, Input } from '@/components/ui-mock';

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAgreed, setIsAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Mock register logic -> Automatically log user in
    const mockSession = { id: 'new-user-id-uuid', email: email || 'user@example.com', role: 'OWNER' };
    const base64Session = Buffer.from(JSON.stringify(mockSession)).toString('base64');
    document.cookie = `ih_session=${base64Session}; path=/`;

    setTimeout(() => {
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <Award className="h-8 w-8 text-blue-500" />
        <span className="font-extrabold text-2xl tracking-wider text-white">InsightHub</span>
      </Link>

      <Card className="w-full max-w-md p-8 border border-slate-800 shadow-2xl space-y-5">
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold text-white">Create Pro Account</h2>
          <p className="text-xs text-slate-400">Unlock enterprise-tier databases and automated scheduling</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs text-slate-400 block font-medium">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <Input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe" 
                className="pl-10" 
                required 
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 block font-medium">Enterprise Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <Input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com" 
                className="pl-10" 
                required 
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 block font-medium">Password (Min 8 Chars)</label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <Input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="pl-10" 
                required 
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-2">
            <input 
              type="checkbox" 
              id="terms" 
              checked={isAgreed}
              onChange={(e) => setIsAgreed(e.target.checked)}
              className="mt-1 rounded bg-slate-950 border-slate-800" 
              required
            />
            <label htmlFor="terms" className="text-xs text-slate-400 leading-normal">
              I agree to the <span className="text-blue-400 hover:underline cursor-pointer">Terms of Service</span> and <span className="text-blue-400 hover:underline cursor-pointer">Privacy Framework</span>.
            </label>
          </div>

          <Button type="submit" className="w-full py-2.5" disabled={loading || !isAgreed}>
            {loading ? 'Setting up Workspace...' : 'Create My BI Team'}
          </Button>
        </form>

        <p className="text-center text-xs text-slate-500">
          Already have a Workspace?{' '}
          <Link href="/login" className="text-blue-400 font-medium hover:underline">Sign In</Link>
        </p>
      </Card>
    </div>
  );
}
