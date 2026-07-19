"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Award, Lock, Mail, ArrowRight } from 'lucide-react';
import { Button, Card, Input } from '@/components/ui-mock';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@insighthub.io');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Verify mock login constraints
    if (email === 'admin@insighthub.io' && password === 'admin123') {
      // Create cookie session token (Base64 wrapper mock)
      const mockSession = { id: 'admin-user-id-uuid-1', email, role: 'ADMIN' };
      const base64Session = Buffer.from(JSON.stringify(mockSession)).toString('base64');
      document.cookie = `ih_session=${base64Session}; path=/`;
      
      router.push('/dashboard');
    } else {
      setError('Invalid login credentials. Please try admin@insighthub.io / admin123');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <Award className="h-8 w-8 text-blue-500" />
        <span className="font-extrabold text-2xl tracking-wider text-white">InsightHub</span>
      </Link>

      <Card className="w-full max-w-md p-8 border border-slate-800 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold text-white">Welcome Back</h2>
          <p className="text-xs text-slate-400">Secure entry to Acme Enterprise Analytics Platform</p>
        </div>

        {error && (
          <div className="bg-red-950/50 border border-red-900 text-red-400 text-xs p-3 rounded text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-4">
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
            <div className="flex justify-between items-center">
              <label className="text-xs text-slate-400 block font-medium">Password</label>
              <Link href="/reset-password" className="text-[10px] text-blue-400 hover:underline">Forgot password?</Link>
            </div>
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

          <Button type="submit" className="w-full py-2.5 flex items-center justify-center gap-2" disabled={loading}>
            {loading ? 'Authenticating...' : 'Sign In To Workspace'}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-800" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-slate-900 px-2 text-slate-400 text-[10px]">Or OAuth Connections</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button 
            type="button" 
            onClick={() => router.push('/dashboard')}
            className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 py-2 rounded text-xs text-slate-300 hover:bg-slate-900 transition-colors"
          >
            Google Cloud Auth
          </button>
          <button 
            type="button" 
            onClick={() => router.push('/dashboard')}
            className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 py-2 rounded text-xs text-slate-300 hover:bg-slate-900 transition-colors"
          >
            GitHub Auth
          </button>
        </div>

        <p className="text-center text-xs text-slate-500">
          New to the Platform?{' '}
          <Link href="/signup" className="text-blue-400 font-medium hover:underline">Create an account</Link>
        </p>
      </Card>
    </div>
  );
}
