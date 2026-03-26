import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TrendingUp, Home, Activity, Store, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userName, setUserName] = useState('Demo User');

  // Sync auth state
  useEffect(() => {
    const checkAuth = () => {
      setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
      setUserName(localStorage.getItem('userName') || 'Demo User');
    };
    checkAuth();
    
    // Listen for custom event triggered by Login
    window.addEventListener('authChange', checkAuth);
    return () => window.removeEventListener('authChange', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
    setShowDropdown(false);
    navigate('/');
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <nav className="border-b border-white/5 bg-[#0a0f1c]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Side: Logo & Links */}
          <div className="flex items-center gap-2 sm:gap-6">
            <Link to="/" className="flex items-center gap-3 mr-2">
              <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-300 hidden sm:block">
                SkillSync
              </span>
            </Link>

            <div className="flex items-center gap-1 sm:gap-2 border-l border-white/10 pl-2 sm:pl-6">
              <Link to="/" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${location.pathname === '/' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Home className="w-4 h-4" /> <span className="hidden md:inline">Home</span>
              </Link>
              <Link to="/benchmark" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${location.pathname === '/benchmark' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Activity className="w-4 h-4" /> <span className="hidden md:inline">Benchmark Tool</span>
              </Link>
              <Link to="/sell" className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors ${location.pathname === '/sell' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
                <Store className="w-4 h-4" /> <span className="hidden md:inline">Courses</span>
              </Link>
            </div>
          </div>

          {/* Right Side: Auth */}
          <div className="flex items-center">
            {!isAuthenticated ? (
              <Link to="/login" className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all shadow-lg shadow-indigo-500/20">
                Log in
              </Link>
            ) : (
              <div className="relative">
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-indigo-500/30">
                    {getInitials(userName)}
                  </div>
                </button>
                
                {showDropdown && (
                  <div className="absolute right-0 mt-3 w-56 rounded-2xl bg-slate-900 border border-white/10 shadow-2xl py-2 overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-white/5 mb-1 bg-slate-800/50">
                      <p className="text-sm font-bold text-white">{userName}</p>
                      <p className="text-xs text-slate-400 truncate">demo.user@skillsync.com</p>
                    </div>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm font-semibold text-rose-400 hover:bg-white/5 flex items-center gap-2 transition-colors">
                      <LogOut className="w-4 h-4" /> Sign out
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
