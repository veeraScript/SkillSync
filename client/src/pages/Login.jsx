import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, Mail, Lock, ArrowRight, ShieldCheck, User } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  
  const handleAuth = (isGoogle = false) => {
    setIsLoading(true);
    
    setTimeout(() => {
      if (isGoogle) {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userName', 'Demo User');
        window.dispatchEvent(new Event('authChange')); 
        setIsLoading(false);
        navigate('/benchmark');
        return;
      }
      
      const email = emailInput.trim();
      const password = passwordInput.trim();
      
      if (!email || !password) {
        alert("Please enter both email and password.");
        setIsLoading(false);
        return;
      }

      const usersDB = JSON.parse(localStorage.getItem('usersDB') || '[]');
      
      if (isRegistering) {
        if (usersDB.find(u => u.email === email)) {
           alert("An account with this email already exists.");
           setIsLoading(false);
           return;
        }
        const newName = nameInput.trim() || 'New User';
        usersDB.push({ email, password, name: newName });
        localStorage.setItem('usersDB', JSON.stringify(usersDB));
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userName', newName);
      } else {
        const existingUser = usersDB.find(u => u.email === email && u.password === password);
        if (!existingUser) {
           alert("User not found or incorrect password!");
           setIsLoading(false);
           return;
        }
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userName', existingUser.name);
      }
      
      window.dispatchEvent(new Event('authChange')); 
      setIsLoading(false);
      navigate('/benchmark'); 
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] flex items-center justify-center relative overflow-hidden p-4">
      
      {/* Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-600/20 blur-[120px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative z-10"
      >
        <div className="p-8 sm:p-10">
          
          <div className="flex justify-center mb-8">
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <TrendingUp className="w-10 h-10" />
            </div>
          </div>

          <h2 className="text-3xl font-extrabold text-center mb-2 tracking-tight">
            {isRegistering ? 'Create your account.' : 'Welcome exactly back.'}
          </h2>
          <p className="text-slate-400 text-center mb-8">
            {isRegistering ? 'Sign up to build your market profile.' : 'Sign in to unlock your personalized market data.'}
          </p>

          <button 
            onClick={() => handleAuth(true)}
            disabled={isLoading}
            className={`w-full flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all font-semibold relative overflow-hidden group ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                {isRegistering ? 'Sign up with Google' : 'Continue with Google'}
              </>
            )}
          </button>

          <div className="flex items-center gap-4 my-8">
            <div className="h-px bg-slate-800 flex-1" />
            <span className="text-slate-500 text-xs font-bold tracking-widest uppercase">Or email</span>
            <div className="h-px bg-slate-800 flex-1" />
          </div>

          <div className="space-y-4">
            {isRegistering && (
              <div className="relative">
                 <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                 <input 
                   type="text" 
                   value={nameInput}
                   onChange={(e) => setNameInput(e.target.value)}
                   placeholder="Full Name" 
                   className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900/50 border border-white/5 focus:outline-none focus:border-indigo-500/50 text-white placeholder-slate-600 transition-all" 
                 />
              </div>
            )}
            <div className="relative">
               <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
               <input 
                 type="email" 
                 value={emailInput}
                 onChange={(e) => setEmailInput(e.target.value)}
                 placeholder="name@company.com" 
                 className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900/50 border border-white/5 focus:outline-none focus:border-indigo-500/50 text-white placeholder-slate-600 transition-all" 
               />
            </div>
            <div className="relative">
               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
               <input 
                 type="password" 
                 value={passwordInput}
                 onChange={(e) => setPasswordInput(e.target.value)}
                 placeholder="Password" 
                 className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900/50 border border-white/5 focus:outline-none focus:border-indigo-500/50 text-white placeholder-slate-600 transition-all" 
               />
            </div>
            
            <button 
              onClick={() => handleAuth(false)}
              disabled={isLoading}
              className="w-full py-3.5 rounded-xl bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              {isRegistering ? 'Create Account' : 'Sign In'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-slate-400">
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => setIsRegistering(!isRegistering)} className="text-indigo-400 font-bold hover:text-indigo-300">
              {isRegistering ? 'Sign In' : 'Sign Up'}
            </button>
          </p>

          <p className="mt-8 text-center text-xs text-slate-500 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Secure SSL Encryption
          </p>

        </div>
      </motion.div>
    </div>
  );
}
