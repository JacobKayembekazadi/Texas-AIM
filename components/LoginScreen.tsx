
import React, { useState } from 'react';
import { BookOpen, ShieldCheck } from 'lucide-react';
import { VALID_USERS, APP_VERSION } from '../constants';
import { User } from '../types';

interface LoginScreenProps {
  onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState("reviewer01@tea-eval.gov");
  const [password, setPassword] = useState("TexasAIM2026!");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (VALID_USERS.includes(email) && password === "TexasAIM2026!") {
      onLogin({ email, name: email.split('@')[0], role: 'TEA Reviewer' });
    } else {
      setError("Invalid credentials. Use provided TEA Reviewer credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden transform transition-all">
        <div className="bg-blue-900 p-8 text-center">
          <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/20">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Texas AIM Mission System</h1>
          <p className="text-blue-200 text-sm mt-1 uppercase tracking-widest font-semibold">Official Evaluation Portal</p>
        </div>
        <div className="p-8">
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-r-md">
            <div className="flex">
              <ShieldCheck className="h-5 w-5 text-amber-600 shrink-0" />
              <div className="ml-3">
                <p className="text-xs text-amber-800 leading-relaxed">
                  <span className="font-bold">Restricted Access:</span> Authorized TEA Reviewers only.
                  All activities are logged and monitored in compliance with NIST 800-53 standards.
                </p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                placeholder="reviewer@tea-eval.gov"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Security Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
                required
              />
            </div>
            {error && (
              <div className="text-red-600 text-sm font-medium bg-red-50 p-2 rounded border border-red-100">
                {error}
              </div>
            )}
            <button 
              type="submit" 
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg shadow-blue-900/20 active:scale-[0.98]"
            >
              Access Secure Dashboard
            </button>
          </form>
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400 font-mono">
             <span>System: {APP_VERSION}</span>
             <span>NIST 800-53 Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
