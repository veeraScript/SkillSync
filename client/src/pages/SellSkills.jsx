import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, Code2, Users, IndianRupee, Sparkles, ArrowRight, ShieldCheck, Search, Star, Filter, Briefcase, PlusCircle, CheckCircle2 } from 'lucide-react';
import '../index.css';

const EXPERT_MOCK_DATA = [
  { id: 1, name: "Rahul Sharma", role: "Sr. AI Engineer", skills: ["Machine Learning", "PyTorch", "AWS"], rate: 5000, rating: 4.9, reviews: 124, type: "Mentoring", avatar: "RS" },
  { id: 2, name: "Priya Patel", role: "Lead Frontend Dev", skills: ["React", "Next.js", "System Design"], rate: 3500, rating: 4.8, reviews: 89, type: "Code Review", avatar: "PP" },
  { id: 3, name: "Arjun Reddy", role: "Cloud Architect", skills: ["AWS", "Kubernetes", "Terraform"], rate: 7000, rating: 5.0, reviews: 210, type: "Freelance", avatar: "AR" },
  { id: 4, name: "Neha Gupta", role: "Data Scientist", skills: ["Python", "Apache Spark", "Snowflake"], rate: 4500, rating: 4.7, reviews: 56, type: "Mentoring", avatar: "NG" },
  { id: 5, name: "Vikram Singh", role: "Blockchain Dev", skills: ["Solidity", "Smart Contracts", "Go"], rate: 8500, rating: 4.9, reviews: 42, type: "Freelance", avatar: "VS" },
  { id: 6, name: "Sneha Rao", role: "Mobile Architect", skills: ["Flutter", "iOS Architecture", "Swift"], rate: 4000, rating: 4.8, reviews: 112, type: "Code Review", avatar: "SR" }
];

export default function SellSkills() {
  const [activeTab, setActiveTab] = useState('browse'); // 'browse' or 'sell'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  
  // Sell Form State
  const [sellFormStep, setSellFormStep] = useState(1);
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);

  const [experts, setExperts] = useState(EXPERT_MOCK_DATA);
  const [newCourse, setNewCourse] = useState({ type: 'Mentoring', title: '', skills: '', rate: 5000 });

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) || 
                          expert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (expert.role && expert.role.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = filterType === 'All' || expert.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-200 font-sans selection:bg-rose-500/30 pb-20">
      {/* Decorative background gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-rose-600/10 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[30%] rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header / Tab Navigation */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-white/5 pb-6">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
            <div className="p-2 rounded-xl bg-gradient-to-br from-rose-500/20 to-orange-500/20 border border-rose-500/30">
              <Store className="w-8 h-8 text-rose-400" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-orange-400">SkillPay Courses</h1>
              <p className="text-sm text-slate-500">Sell your courses globally.</p>
            </div>
          </div>
          
          <div className="flex bg-slate-900/50 p-1 rounded-xl border border-white/10">
            <button 
              onClick={() => setActiveTab('browse')}
              className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${activeTab === 'browse' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Browse Courses
            </button>
            <button 
              onClick={() => setActiveTab('sell')}
              className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'sell' ? 'bg-gradient-to-r from-rose-500 to-orange-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              Upload Course <Sparkles className="w-4 h-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'browse' ? (
            <motion.div key="browse" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              
              {/* Search and Filters */}
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search for topics (e.g. React, Python) or courses..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-900/50 border border-white/10 focus:outline-none focus:border-rose-500/50 text-white placeholder-slate-500 transition-all"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                  {['All', 'Mentoring', 'Code Review', 'Freelance'].map(type => (
                    <button 
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`px-6 py-4 rounded-2xl border font-medium whitespace-nowrap transition-all ${filterType === type ? 'bg-rose-500/20 border-rose-500/50 text-rose-300' : 'bg-slate-900/50 border-white/10 text-slate-400 hover:bg-slate-800'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experts Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredExperts.map((expert) => (
                  <div key={expert.id} className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-3xl p-6 hover:bg-slate-800/50 hover:border-white/10 transition-all group overflow-hidden relative">
                    {/* Badge */}
                    <div className="absolute top-0 right-0 max-w-[120px]">
                      <div className="bg-gradient-to-bl from-rose-500/20 to-transparent p-4 pb-6 pl-6 rounded-bl-full">
                        <BadgeIcon type={expert.type} />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500/30 to-rose-500/30 flex items-center justify-center border border-white/10 text-lg font-bold">
                        {expert.avatar}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{expert.name}</h3>
                        <p className="text-sm text-slate-400">{expert.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 border-b border-white/5 pb-5 mb-5">
                      <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold">
                        <Star className="w-4 h-4 fill-current" /> {expert.rating}
                      </div>
                      <span className="text-slate-500 text-sm">({expert.reviews} reviews)</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {expert.skills.map((skill, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded bg-white/5 text-slate-300 text-xs border border-white/5">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mt-auto">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Rate</p>
                        <p className="text-emerald-400 font-extrabold text-xl">₹{expert.rate.toLocaleString('en-IN')}<span className="text-sm text-slate-500 font-normal">/hr</span></p>
                      </div>
                      {expert.isMyCourse ? (
                        <button 
                          onClick={() => setExperts(experts.filter(e => e.id !== expert.id))}
                          className="px-5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 hover:text-white transition-colors border border-rose-500/30 text-rose-400 font-semibold text-sm shadow-xl"
                        >
                          Delete Course
                        </button>
                      ) : (
                        <button className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-rose-500 hover:text-white transition-colors border border-white/10 font-semibold text-sm shadow-xl">
                          Book Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {filteredExperts.length === 0 && (
                  <div className="col-span-full py-20 text-center text-slate-500">
                    No experts found matching your criteria. Try adjusting your filters!
                  </div>
                )}
              </div>
            </motion.div>

          ) : (

            <motion.div key="sell" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="max-w-2xl mx-auto">
                {!published ? (
                  <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                    
                    {/* Progress Bar */}
                    <div className="flex gap-2 mb-8">
                      {[1, 2, 3].map(stepIndex => (
                        <div key={stepIndex} className={`h-1.5 flex-1 rounded-full ${sellFormStep >= stepIndex ? 'bg-rose-500' : 'bg-slate-800'}`} />
                      ))}
                    </div>

                    {sellFormStep === 1 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <h2 className="text-2xl font-bold mb-2">What service will you offer?</h2>
                        <p className="text-slate-400 mb-6">Select the primary way you want to monetize your skills.</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[
                            { id: 'Mentoring', icon: Users, desc: "1-on-1 calls" },
                            { id: 'Code Review', icon: Code2, desc: "Async PR checks" },
                            { id: 'Freelance', icon: Briefcase, desc: "Project work" }
                          ].map(opt => (
                            <div 
                              key={opt.id} 
                              onClick={() => { setNewCourse({...newCourse, type: opt.id}); setSellFormStep(2); }}
                              className="cursor-pointer p-6 rounded-2xl border border-white/10 hover:border-rose-500/50 hover:bg-rose-500/5 bg-slate-950/50 transition-all flex flex-col items-center text-center group"
                            >
                              <opt.icon className="w-8 h-8 text-slate-500 group-hover:text-rose-400 mb-3 transition-colors" />
                              <h4 className="font-bold text-white mb-1">{opt.id}</h4>
                              <p className="text-xs text-slate-500">{opt.desc}</p>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {sellFormStep === 2 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6">Highlight your expertise</h2>
                        
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-2">Listing Title / Headline</label>
                          <input type="text" value={newCourse.title} onChange={e => setNewCourse({...newCourse, title: e.target.value})} placeholder="e.g. Senior Machine Learning Engineer at FAANG" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-rose-500" />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-2">Top Skills (Comma separated)</label>
                          <input type="text" value={newCourse.skills} onChange={e => setNewCourse({...newCourse, skills: e.target.value})} placeholder="e.g. Python, TensorFlow, RAG" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-rose-500" />
                        </div>

                        <div className="flex gap-4 mt-8">
                          <button onClick={() => setSellFormStep(1)} className="px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-slate-800">Back</button>
                          <button onClick={() => setSellFormStep(3)} className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold hover:opacity-90 transition-opacity">Continue</button>
                        </div>
                      </motion.div>
                    )}

                    {sellFormStep === 3 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                        <h2 className="text-2xl font-bold mb-6">Set your pricing</h2>
                        
                        <div className="bg-slate-950/50 p-6 rounded-2xl border border-white/5">
                          <label className="block text-sm font-medium text-slate-400 mb-4 whitespace-nowrap">Hourly Rate (₹)</label>
                          <div className="flex items-center gap-4 text-4xl font-black text-rose-400">
                             ₹<input type="number" value={newCourse.rate} onChange={e => setNewCourse({...newCourse, rate: Number(e.target.value)})} step={500} min={500} className="bg-transparent border-b-2 border-slate-700 focus:border-rose-500 outline-none w-full max-w-[200px]" />
                          </div>
                          <p className="text-sm text-slate-500 mt-4"><ShieldCheck className="w-4 h-4 inline mr-1"/> Top earners in your stack charge ~₹7,500/hr</p>
                        </div>

                        <div className="flex gap-4 mt-8">
                          <button onClick={() => setSellFormStep(2)} className="px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:bg-slate-800" disabled={isPublishing}>Back</button>
                          <button 
                            onClick={() => {
                              setIsPublishing(true);
                              setTimeout(() => {
                                const courseObj = {
                                  id: Date.now(),
                                  name: "You (Creator)",
                                  role: newCourse.title || "Subject Matter Expert",
                                  skills: newCourse.skills ? newCourse.skills.split(',').map(s => s.trim()) : ["Custom Skill"],
                                  rate: newCourse.rate,
                                  rating: 5.0,
                                  reviews: 0,
                                  type: newCourse.type,
                                  avatar: "YOU",
                                  isMyCourse: true
                                };
                                setExperts([courseObj, ...experts]);
                                setIsPublishing(false);
                                setPublished(true);
                              }, 2000);
                            }} 
                            disabled={isPublishing}
                            className={`flex-1 px-6 py-3 rounded-xl font-bold transition-all flex justify-center items-center gap-2 ${isPublishing ? 'bg-slate-800 text-slate-500' : 'bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:opacity-90'}`}
                          >
                            {isPublishing ? <div className="w-5 h-5 border-2 border-rose-500/30 border-t-rose-500 rounded-full animate-spin"/> : 'Publish Course'}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-900/20 border border-emerald-500/30 rounded-3xl p-10 text-center relative overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-emerald-500/10 blur-[100px] pointer-events-none"/>
                    <div className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10">
                      <CheckCircle2 className="w-12 h-12 text-emerald-400" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-white mb-4 relative z-10">You're live! 🎉</h2>
                    <p className="text-emerald-200/80 text-lg mb-8 relative z-10 max-w-md mx-auto">
                      Your expertise is now broadcasted to thousands of tech companies and eager learners globally. Wait for the booking requests to roll in!
                    </p>
                    <button onClick={() => {
                      setActiveTab('browse');
                      setSellFormStep(1);
                      setPublished(false);
                      setSearchQuery('');
                      setFilterType('All');
                      setNewCourse({ type: 'Mentoring', title: '', skills: '', rate: 5000 });
                    }} className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold transition-colors relative z-10 backdrop-blur-md border border-white/20">
                      View My Course in Browse Feed
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Helper badge component
function BadgeIcon({ type }) {
  if (type === 'Mentoring') return <Users className="w-4 h-4 text-blue-400" />;
  if (type === 'Code Review') return <Code2 className="w-4 h-4 text-emerald-400" />;
  return <Briefcase className="w-4 h-4 text-rose-400" />;
}
