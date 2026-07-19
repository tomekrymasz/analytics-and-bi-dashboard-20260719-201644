"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Award, Mail, ArrowLeft, Send } from 'lucide-react';
import { Button, Card, Input } from '@/components/ui-mock';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSuccess(true);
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
          <h2 className="text-xl font-bold text-white font-mono">Reset Platform Password</h2>
          <p className="text-xs text-slate-400">Request encrypted security credential linkage</p>
        </div>

        {success ? (
          <div className="bg-emerald-950/40 border border-emerald-900 text-emerald-400 text-xs p-4 rounded text-center space-y-3">
            <p>If that email exists in our records, a secure reset instruction link will be dispatched shortly.</p>
            <Link href="/login" className="inline-block text-xs font-semibold text-white underline">Back to Login</Link>
          </div>
        ) : (
          <form onSubmit={handleReset} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 block font-medium">Enterprise Email Address</label>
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

            <Button type="submit" className="w-full py-2.5 flex items-center justify-center gap-2">
              <Send className="h-4 w-4" />
              Dispatch Security Link
            </Button>
          </form>
        )}

        <div className="text-center">
          <Link href="/login" className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-slate-100 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to User Authentication
          </Link>
        </div>
      </Card>
    </div>
  );
}
