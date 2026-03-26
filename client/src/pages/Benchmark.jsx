import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, AreaChart, Area, Cell, Legend
} from 'recharts';
import { Calculator, Award, Building2, TrendingUp, CheckCircle2, ChevronRight, Check, Upload, FileText, Download, Share2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { useNavigate } from 'react-router-dom';
import '../index.css';

const SKILLS_DATABASE = [
  { name: "Cloud Architecture", rate: 0.15 }, { name: "Advanced LLM Fine-Tuning", rate: 0.20 },
  { name: "System Design", rate: 0.12 }, { name: "Machine Learning", rate: 0.14 },
  { name: "AWS", rate: 0.10 }, { name: "Docker", rate: 0.08 },
  { name: "React", rate: 0.08 }, { name: "Node.js", rate: 0.08 },
  { name: "Python", rate: 0.05 }, { name: "SQL", rate: 0.05 },
  { name: "Kubernetes", rate: 0.12 }, { name: "Azure", rate: 0.09 },
  { name: "GCP", rate: 0.10 }, { name: "Go", rate: 0.11 },
  { name: "Rust", rate: 0.15 }, { name: "C++", rate: 0.07 },
  { name: "Java", rate: 0.06 }, { name: "Spring Boot", rate: 0.08 },
  { name: "Angular", rate: 0.04 }, { name: "Vue.js", rate: 0.05 },
  { name: "TypeScript", rate: 0.08 }, { name: "GraphQL", rate: 0.09 },
  { name: "REST APIs", rate: 0.03 }, { name: "MongoDB", rate: 0.06 },
  { name: "PostgreSQL", rate: 0.07 }, { name: "Redis", rate: 0.07 },
  { name: "Kafka", rate: 0.12 }, { name: "RabbitMQ", rate: 0.08 },
  { name: "Microservices", rate: 0.14 }, { name: "CI/CD", rate: 0.09 },
  { name: "Terraform", rate: 0.13 }, { name: "Cybersecurity", rate: 0.16 },
  { name: "Data Engineering", rate: 0.14 }, { name: "Data Science", rate: 0.12 },
  { name: "PyTorch", rate: 0.15 }, { name: "TensorFlow", rate: 0.13 },
  { name: "Computer Vision", rate: 0.18 }, { name: "NLP", rate: 0.16 },
  { name: "MLOps", rate: 0.17 }, { name: "Data Warehousing", rate: 0.09 },
  { name: "Snowflake", rate: 0.13 }, { name: "Databricks", rate: 0.12 },
  { name: "Apache Spark", rate: 0.11 }, { name: "Scala", rate: 0.10 },
  { name: "Hadoop", rate: 0.04 }, { name: "Elasticsearch", rate: 0.08 },
  { name: "WebRTC", rate: 0.14 }, { name: "Blockchain", rate: 0.12 },
  { name: "Smart Contracts", rate: 0.15 }, { name: "Solidity", rate: 0.16 },
  { name: "Flutter", rate: 0.08 }, { name: "React Native", rate: 0.07 },
  { name: "Swift", rate: 0.09 }, { name: "Kotlin", rate: 0.08 },
  { name: "Android Architecture", rate: 0.10 }, { name: "iOS Architecture", rate: 0.11 },
  { name: "AR/VR", rate: 0.14 }, { name: "Unity", rate: 0.06 },
  { name: "Unreal Engine", rate: 0.08 }, { name: "Generative AI", rate: 0.22 },
  { name: "RAG Automation", rate: 0.19 }, { name: "Agentic AI", rate: 0.25 },
  { name: "Prompt Engineering", rate: 0.08 }
];

const SKILLS_LIST = SKILLS_DATABASE.map(s => s.name);

const NON_TECH_SKILLS = [
  "Product Strategy & Product Analytics", "Business Analysis & Market Research",
  "Growth Thinking & User-Centric Design", "Data-driven decision making",
  "People Management & Team Leadership", "Strategic Planning & Execution",
  "Stakeholder Communication & Coordination", "Cross-functional Collaboration",
  "Public Speaking & Technical Presentations", "Technical Writing & Documentation",
  "Client Interaction & Requirement Gathering", "Conflict Resolution & Decision Making",
  "Agile / Scrum Methodologies", "JIRA & Confluence",
  "Risk Assessment & Management", "Vendor / Resource Coordination"
];

const SkillSyncApp = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    experience: '',
    selectedSkills: [],
    currentLevel: '',
    location: '',
    currentSalary: '',
    certifications: '',
    resumeScores: { impact: 50, depth: 50, demand: 50 }
  });
  
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isParsingResume, setIsParsingResume] = useState(false);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [showCityDropdown, setShowCityDropdown] = useState(false);
  const cityOptions = [
    "Remote", "Agra", "Ahmedabad", "Ajmer", "Aligarh", "Allahabad", "Amravati", "Amritsar", "Asansol", "Aurangabad",
    "Bangalore", "Bareilly", "Belagavi", "Bhavnagar", "Bhilai", "Bhiwandi", "Bhopal", "Bhubaneswar", "Bikaner", "Bokaro",
    "Chandigarh", "Chennai", "Coimbatore", "Cuttack", "Dehradun", "Delhi", "Delhi NCR", "Dhanbad", "Durgapur",
    "Faridabad", "Firozabad", "Ghaziabad", "Gorakhpur", "Gulbarga", "Guntur", "Gurgaon", "Guwahati", "Gwalior",
    "Hubli-Dharwad", "Hyderabad", "Indore", "Jabalpur", "Jaipur", "Jalandhar", "Jalgaon", "Jammu", "Jamnagar", "Jamshedpur", "Jhansi", "Jodhpur",
    "Kakinada", "Kannur", "Kanpur", "Kochi", "Kohlapur", "Kolkata", "Kollam", "Kota", "Kozhikode", "Kurnool",
    "Lucknow", "Ludhiana", "Madurai", "Malappuram", "Mangalore", "Meerut", "Moradabad", "Mumbai", "Mysore",
    "Nagpur", "Nanded", "Nashik", "Nellore", "Noida",
    "Patna", "Pondicherry", "Pune", "Raipur", "Rajkot", "Ranchi", "Rourkela",
    "Salem", "Sangli", "Siliguri", "Solapur", "Srinagar", "Surat", "Thiruvananthapuram", "Thrissur", "Tiruchirappalli", "Tirunelveli", "Tiruppur",
    "Ujjain", "Vadodara", "Varanasi", "Vasai-Virar", "Vellore", "Vijayawada", "Visakhapatnam", "Warangal"
  ];
  
  const [searchQuery, setSearchQuery] = useState('');
  const [uploadedCerts, setUploadedCerts] = useState([]);
  const [isExporting, setIsExporting] = useState(false);

  // What-if simulator state
  const [targetSkills, setTargetSkills] = useState([]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if(file && file.type === 'application/pdf') {
      setIsParsingResume(true);
      
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      try {
        const response = await axios.post('http://localhost:8000/parse', formDataUpload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        
        const { skills, experience, scores } = response.data;
        
        setFormData(prev => ({
          ...prev,
          experience: experience || '2',
          location: 'Bangalore', // default
          currentLevel: 'SDE II', // default
          selectedSkills: skills && skills.length > 0 ? skills : ['React', 'Node.js', 'AWS', 'System Design', 'People Management & Team Leadership', 'Data-driven decision making'],
          resumeScores: scores || { impact: 88, depth: 93, demand: 85 }
        }));
      } catch (err) {
        console.error("Parse error:", err);
        // Fallback
        setFormData(prev => ({
          ...prev,
          experience: '2',
          location: 'Bangalore',
          currentLevel: 'SDE II',
          selectedSkills: ['React', 'Node.js', 'AWS', 'System Design', 'People Management & Team Leadership', 'Data-driven decision making'],
          resumeScores: { impact: 60, depth: 65, demand: 70 }
        }));
      } finally {
        setResumeUploaded(true);
        setIsParsingResume(false);
        setStep(2);
      }
    } else if (file) {
      alert("Please upload a valid PDF file.");
    }
  };

  const handleSkillToggle = (skill) => {
    setFormData(prev => ({
      ...prev,
      selectedSkills: prev.selectedSkills.includes(skill)
        ? prev.selectedSkills.filter(s => s !== skill)
        : [...prev.selectedSkills, skill]
    }));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(step < 3) {
      setStep(step + 1);
      return;
    }
    
    setLoading(true);
    const payload = {
      experience: parseInt(formData.experience) || 0,
      skills: formData.selectedSkills,
      currentLevel: formData.currentLevel,
      location: formData.location,
      currentSalary: parseFloat(formData.currentSalary) * 100000 || 0,
      certifications: uploadedCerts.length,
      resumeScores: formData.resumeScores
    };
    
    try {
      const response = await axios.post('http://localhost:8000/predict', payload);
      setResults({
        ...response.data,
        currentSalary: payload.currentSalary,
        highPerkCompanies: [
          { name: "StartupX", equity: 500000 },
          { name: "BenefitCorp", equity: 200000 }
        ]
      });
      setStep(4);
    } catch (err) {
      console.error(err);
      // Smart Prediction Heuristics (Indian IT Scale) Fallback
      const industryBase = 350000 + (payload.experience * 180000);
      const certificationPremium = (payload.certifications || 0) * 50000;
      
      const scores = payload.resumeScores;
      const avgScore = (scores.impact + scores.depth + scores.demand) / 300;
      const aiMultiplier = 1.0 + (avgScore * 0.25);

      const rawMarketValue = (industryBase + certificationPremium) * aiMultiplier;
      const cityMultiplier = { "Bangalore": 1.25, "Hyderabad": 1.15, "Pune": 1.10, "Chennai": 1.05, "Remote": 1.00 }[payload.location] || 1.15;
      
      let localizedMarketValue = rawMarketValue * cityMultiplier;

      const calculatedMarketSalary = Math.round(localizedMarketValue / 50000) * 50000;

      // Dynamically filter mock skills with percentage multipliers
      const allMockSkillsRates = SKILLS_DATABASE;
      
      const dynamicMissingSkills = allMockSkillsRates
        .filter(s => !formData.selectedSkills.includes(s.name))
        .map(s => ({ name: s.name, salaryBoost: Math.round((calculatedMarketSalary * s.rate) / 10000) * 10000 }))
        .sort((a, b) => b.salaryBoost - a.salaryBoost);
        
      const totalBoost = dynamicMissingSkills.reduce((sum, s) => sum + s.salaryBoost, 0);

      setResults({
        currentSalary: payload.currentSalary,
        predictedMarketSalary: calculatedMarketSalary,
        potentialSalary: calculatedMarketSalary + totalBoost,
        missingSkills: dynamicMissingSkills,
        highPerkCompanies: [
          { name: "StartupX", equity: 500000 },
          { name: "BenefitCorp", equity: 200000 }
        ],
        city_salary_map: [
          { city: "Bangalore", salary: Math.round(calculatedMarketSalary * 1.25) },
          { city: "Hyderabad", salary: Math.round(calculatedMarketSalary * 1.15) },
          { city: "Pune", salary: Math.round(calculatedMarketSalary * 1.10) },
          { city: "Chennai", salary: Math.round(calculatedMarketSalary * 1.05) },
          { city: "Remote", salary: Math.round(calculatedMarketSalary * 1.00) }
        ],
        skill_roi_timeline: [
          { year: "Year 1", roi: totalBoost * 0.3 },
          { year: "Year 2", roi: totalBoost * 0.6 },
          { year: "Year 3", roi: totalBoost * 0.9 },
          { year: "Year 4", roi: totalBoost * 1.2 },
          { year: "Year 5", roi: totalBoost * 1.5 }
        ]
      });
      setStep(4);
    } finally {
      setLoading(false);
    }
  };

  // What-If Dynamic Calculation
  const additionalBoost = targetSkills.reduce((acc, skill) => {
    return acc + (skill.salaryBoost || 0);
  }, 0);
  
  const displayPotentialSalary = results ? results.predictedMarketSalary + additionalBoost : 0;

  const handleDownloadPDF = async () => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
      alert("Please Log In or Register to export PDF reports.");
      navigate('/login');
      return;
    }
    
    const element = document.getElementById('dashboard-content');
    if(!element) return;
    setIsExporting(true);
    try {
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#0a0f1c' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('SkillSync_Salary_Benchmark.pdf');
    } catch (err) {
      console.error("PDF Export failed", err);
      alert("Failed to export PDF. Check console for details.");
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
      alert("Please Log In or Register to share your benchmarks.");
      navigate('/login');
      return;
    }
    
    const shareText = `Check out my SkillSync Market Value! I have a demand match of ${Math.min(100, 45 + (formData.selectedSkills.length * 12))}% and a projected base of ${(results?.predictedMarketSalary/100000).toFixed(1)} LPA in ${formData.location}.`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'My SkillSync Benchmark', text: shareText, url: window.location.href });
      } catch (err) { console.log(err); }
    } else {
      navigator.clipboard.writeText(shareText);
      alert("Results copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Decorative background gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-600/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">


        <main>
          <AnimatePresence mode="wait">
            {step < 4 ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl mx-auto"
              >
                <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                  <div className="mb-8">
                    <div className="flex justify-between text-sm font-medium text-slate-400 mb-4">
                      <span>Step {step} of 3</span>
                      <span>{step === 1 ? 'Profile' : step === 2 ? 'Skills' : 'Current Comp'}</span>
                    </div>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                        initial={{ width: `${(step - 1) * 33}%` }}
                        animate={{ width: `${step * 33.33}%` }}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {step === 1 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                        <h2 className="text-2xl font-semibold mb-6">Let's build your profile</h2>
                        
                        {/* PDF Upload Zone */}
                        <div className="mb-6 border-2 border-dashed border-slate-700 rounded-2xl p-8 text-center hover:bg-slate-800/50 hover:border-indigo-500/50 transition-all duration-300 relative group overflow-hidden">
                          <input type="file" accept="application/pdf" onChange={handleFileUpload} disabled={isParsingResume} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                          
                          {isParsingResume ? (
                            <div className="flex flex-col items-center gap-4">
                              <div className="relative">
                                <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
                                <FileText className="w-5 h-5 text-indigo-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                              </div>
                              <p className="text-indigo-400 font-medium animate-pulse">Extracting skills & experience using AI...</p>
                            </div>
                          ) : resumeUploaded ? (
                             <div className="flex flex-col items-center gap-3">
                              <div className="p-3 bg-emerald-500/20 rounded-full">
                                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                              </div>
                              <div>
                                <p className="text-emerald-400 font-medium">Resume Successfully Parsed!</p>
                                <p className="text-sm text-slate-400">Review your auto-filled details below</p>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center gap-3">
                              <div className="p-4 bg-indigo-500/10 rounded-full group-hover:scale-110 transition-transform">
                                <Upload className="w-8 h-8 text-indigo-400" />
                              </div>
                              <div>
                                <p className="text-white font-medium text-lg">Upload Resume (PDF)</p>
                                <p className="text-sm text-slate-400 mt-1">We'll automatically extract your skills and experience.</p>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-center gap-4 mb-6">
                          <div className="h-px bg-slate-800 flex-1" />
                          <span className="text-slate-500 text-xs font-bold tracking-widest">OR FILL MANUALLY</span>
                          <div className="h-px bg-slate-800 flex-1" />
                        </div>

                        <div className="relative">
                          <label className="block text-sm font-medium text-slate-400 mb-2">Location</label>
                          <input 
                            required 
                            name="location" 
                            value={formData.location} 
                            onChange={(e) => { handleChange(e); setShowCityDropdown(true); }} 
                            onFocus={() => setShowCityDropdown(true)}
                            onBlur={() => setTimeout(() => setShowCityDropdown(false), 200)}
                            placeholder="Search city e.g. Bangalore" 
                            autoComplete="off"
                            className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium" 
                          />
                          <AnimatePresence>
                            {showCityDropdown && (
                              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute z-50 w-full mt-2 bg-slate-900 border border-indigo-500/30 rounded-xl shadow-2xl max-h-48 overflow-y-auto custom-scrollbar overflow-hidden">
                                {cityOptions.filter(c => c.toLowerCase().includes(formData.location.toLowerCase())).map(city => (
                                  <div 
                                    key={city} 
                                    onClick={() => { setFormData(prev => ({ ...prev, location: city })); setShowCityDropdown(false); }}
                                    className="px-4 py-3 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-cyan-600 cursor-pointer text-slate-300 hover:text-white transition-all border-b border-white/5 last:border-0 font-medium"
                                  >
                                    {city}
                                  </div>
                                ))}
                                {cityOptions.filter(c => c.toLowerCase().includes(formData.location.toLowerCase())).length === 0 && (
                                  <div className="px-4 py-3 text-slate-500 text-sm">No exact match. Your custom city will still be accepted.</div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Current Level</label>
                            <input required name="currentLevel" value={formData.currentLevel} onChange={handleChange} placeholder="e.g. L4, Senior" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Years of Experience</label>
                            <input required type="number" min="0" max="50" name="experience" value={formData.experience} onChange={handleChange} placeholder="0" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all" />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5 flex flex-col h-[400px]">
                        <h2 className="text-2xl font-semibold mb-2">What skills do you possess?</h2>
                        
                        <div className="relative mb-4">
                          <input 
                            type="text" 
                            placeholder="Search skills (e.g. React, AWS, Rust)..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-slate-950/80 border border-indigo-500/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                          />
                        </div>

                        <div className="overflow-y-auto pr-2 flex-1 content-start space-y-8" style={{ scrollbarWidth: 'thin', scrollbarColor: '#4f46e5 #0f172a' }}>
                          
                          {/* Technical Skills Category */}
                          <div>
                            <h3 className="text-xs font-bold text-indigo-400 mb-3 uppercase tracking-wider">Technical Skills</h3>
                            <div className="grid grid-cols-2 gap-3">
                              {SKILLS_LIST
                                .filter(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map(skill => (
                                <div 
                                  key={skill}
                                  onClick={() => handleSkillToggle(skill)}
                                  className={`cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all duration-200 ${formData.selectedSkills.includes(skill) ? 'bg-indigo-500/10 border-indigo-500 text-indigo-300' : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-white/10'}`}
                                >
                                  <span className="font-medium text-sm">{skill}</span>
                                  <div className={`w-5 h-5 rounded-md flex flex-shrink-0 items-center justify-center border ${formData.selectedSkills.includes(skill) ? 'bg-indigo-500 border-indigo-500' : 'border-slate-600'}`}>
                                    {formData.selectedSkills.includes(skill) && <Check className="w-3 h-3 text-white" />}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Non-Technical Skills Category */}
                          <div className="pb-6">
                            <h3 className="text-xs font-bold text-cyan-400 mb-3 uppercase tracking-wider">Product, Business & Soft Skills</h3>
                            <div className="grid grid-cols-2 gap-3">
                              {NON_TECH_SKILLS
                                .filter(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map(skill => (
                                <div 
                                  key={skill}
                                  onClick={() => handleSkillToggle(skill)}
                                  className={`cursor-pointer p-3 rounded-xl border flex items-center justify-between transition-all duration-200 ${formData.selectedSkills.includes(skill) ? 'bg-cyan-500/10 border-cyan-500 text-cyan-300' : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-white/10'}`}
                                >
                                  <span className="font-medium text-sm">{skill}</span>
                                  <div className={`w-5 h-5 rounded-md flex flex-shrink-0 items-center justify-center border ${formData.selectedSkills.includes(skill) ? 'bg-cyan-500 border-cyan-500' : 'border-slate-600'}`}>
                                    {formData.selectedSkills.includes(skill) && <Check className="w-3 h-3 text-white" />}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                        <h2 className="text-2xl font-semibold mb-6">Current Compensation Details</h2>
                        <div>
                          <label className="block text-sm font-medium text-slate-400 mb-2">Current Base Salary (LPA)</label>
                          <input required type="number" min="0" max="500" step="0.5" name="currentSalary" value={formData.currentSalary} onChange={handleChange} placeholder="e.g. 15.5" className="w-full bg-slate-950/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all text-xl" />
                        </div>
                        <div className="grid grid-cols-1 gap-5">
                          <div>
                            <label className="block text-sm font-medium text-slate-400 mb-2">Upload Certifications (Optional)</label>
                            <div className="border-2 border-dashed border-slate-700/70 rounded-xl p-6 text-center hover:bg-slate-800/30 hover:border-indigo-500/50 transition-all relative">
                              <input 
                                type="file" 
                                multiple 
                                accept=".pdf,.png,.jpg,.jpeg" 
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                                onChange={(e) => {
                                  if(e.target.files) {
                                    const newFiles = Array.from(e.target.files);
                                    setUploadedCerts(prev => [...prev, ...newFiles]);
                                  }
                                }}
                              />
                              <Upload className="w-6 h-6 text-indigo-400 mx-auto mt-2" />
                              <p className="text-sm font-medium text-white mt-3">Click or drag certificate files here</p>
                              <p className="text-xs text-slate-500 mt-1">PDF, JPG, PNG accepted. Each cert automatically boosts your Market Value prediction.</p>
                            </div>
                            
                            {/* Render Uploaded Chips */}
                            {uploadedCerts.length > 0 && (
                              <div className="flex flex-wrap gap-2 mt-4">
                                {uploadedCerts.map((cert, idx) => (
                                  <div key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 border border-indigo-500/30 rounded-lg group">
                                    <FileText className="w-4 h-4 text-indigo-400" />
                                    <span className="text-xs font-medium text-indigo-200 truncate max-w-[150px]">{cert.name}</span>
                                    <button 
                                      type="button" 
                                      onClick={() => setUploadedCerts(uploadedCerts.filter((_, i) => i !== idx))}
                                      className="ml-1 text-slate-500 hover:text-rose-400 transition-colors z-20"
                                    >
                                      &times;
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    <div className="pt-6 mt-6 border-t border-white/5 pb-2 flex justify-between">
                      {step > 1 && (
                        <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-3 text-slate-400 hover:text-white transition-colors">
                          Back
                        </button>
                      )}
                      <button 
                        type="submit" 
                        disabled={loading}
                        className={`ml-auto px-8 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${loading ? 'bg-indigo-500/50 text-white/50 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-90 shadow-lg shadow-indigo-500/20 text-white'}`}
                      >
                        {loading ? 'Analyzing...' : step === 3 ? 'Reveal Benchmarks' : 'Continue'}
                        {!loading && <ChevronRight className="w-5 h-5" />}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
             ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                id="dashboard-content"
                className="w-full"
              >
                <div className="flex justify-between items-center mb-6" data-html2canvas-ignore>
                  <h2 className="text-2xl font-bold text-white">Your Market Benchmark</h2>
                  <div className="flex items-center gap-3">
                    <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors border border-white/5">
                      <Share2 className="w-4 h-4" /> Share
                    </button>
                    <button onClick={handleDownloadPDF} disabled={isExporting} className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50">
                      <Download className={`w-4 h-4 ${isExporting ? 'animate-bounce' : ''}`} /> 
                      {isExporting ? 'Exporting...' : 'Export PDF'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Left Column: Top Level Stats & Simulator */}
                <div className="lg:col-span-1 space-y-6">
                  {/* Market Value & Demand Score */}
                  <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                       <Award className="w-24 h-24" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-slate-400 font-medium">Estimated Market Value</h3>
                      <div className="bg-indigo-500/20 border border-indigo-500/50 text-indigo-300 text-xs px-2 py-1 rounded-full font-bold">
                        {Math.min(100, 45 + (formData.selectedSkills.length * 12))}% Demand Match
                      </div>
                    </div>
                    
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-6xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-emerald-400 to-teal-500 blur-[0.3px]">
                        {parseFloat((displayPotentialSalary / 100000).toFixed(1))}
                      </span>
                      <span className="text-xl font-black text-emerald-500/60 tracking-[0.2em] uppercase">
                        LPA
                      </span>
                    </div>
                    
                    <div className="space-y-3 mt-6 border-t border-white/5 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Your Current</span>
                        <span className="font-semibold">{(results.currentSalary / 100000).toFixed(1)} <span className="text-[10px] text-slate-500 tracking-wider">LPA</span></span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">Base Benchmark</span>
                        <span className="font-semibold text-indigo-300">{(results.predictedMarketSalary / 100000).toFixed(1)} <span className="text-[10px] text-indigo-500/60 tracking-wider">LPA</span></span>
                      </div>
                    </div>
                    
                    {results.predictedMarketSalary > results.currentSalary && (
                      <div className="mt-5 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
                        <p className="font-bold flex items-center gap-1.5 mb-1"><TrendingUp className="w-3.5 h-3.5" /> High Placement Potential!</p>
                        <p className="opacity-90 leading-relaxed text-[10px]">You are undervalued! Focus on mastering the exact <strong>missing skills</strong> calculated below—this will aggressively reduce your chance of rejection and bridge the gap to this higher market tier.</p>
                      </div>
                    )}

                    {results.currentSalary > results.predictedMarketSalary && (
                      <div className="mt-5 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-xs text-indigo-300 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                        <p className="font-bold flex items-center gap-1.5 mb-1"><LineChart className="w-3.5 h-3.5" /> Market Leader Alignment</p>
                        <p className="opacity-90 leading-relaxed text-[10px] mb-2">You are currently placed above the standard algorithmic benchmark! To confidently justify this premium tier during interviews and prevent rejections, fortify your profile by learning these exact skills:</p>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {results.missingSkills?.slice(0, 3).map((ms, i) => (
                            <span key={i} className="px-2 py-0.5 bg-indigo-500/30 rounded border border-indigo-500/50 text-[10px] font-semibold text-indigo-100">
                              {ms.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    
                  </div>

                  {/* AI Resume Analysis (Visible if parsed) */}
                  {resumeUploaded && (
                    <div className="bg-gradient-to-b from-indigo-900/40 to-slate-900/50 backdrop-blur-xl border border-indigo-500/20 rounded-3xl p-6 shadow-xl">
                      <h3 className="text-lg font-semibold mb-5 flex items-center gap-2 text-indigo-300">
                        <FileText className="w-5 h-5" /> AI Resume Scores
                      </h3>
                      
                      <div className="space-y-4 mb-6">
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-300">Impact Score</span><span className="text-indigo-300 font-bold">{formData.resumeScores.impact}/100</span></div>
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-indigo-500" style={{width: `${formData.resumeScores.impact}%`}}/></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-300">Skill Depth</span><span className="text-emerald-400 font-bold">{formData.resumeScores.depth}/100</span></div>
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-emerald-400" style={{width: `${formData.resumeScores.depth}%`}}/></div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1"><span className="text-slate-300">Market Demand</span><span className="text-cyan-400 font-bold">{formData.resumeScores.demand}/100</span></div>
                          <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-cyan-400" style={{width: `${formData.resumeScores.demand}%`}}/></div>
                        </div>
                      </div>

                      <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-3">Actionable Feedback</h4>
                      <ul className="space-y-2">
                        <li className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          Quantify your backend impacts (e.g. 'reduced latency by 40%').
                        </li>
                        <li className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          Move 'System Design' higher up to trigger ATS parsers sooner.
                        </li>
                      </ul>
                    </div>
                  )}

                  {/* Skills Simulator & Target Salary */}
                  <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl">
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-2">
                        <Calculator className="w-5 h-5 text-indigo-400" />
                        <h3 className="text-lg font-semibold">Skills Simulator</h3>
                      </div>
                    </div>
                    
                    <div className="mb-5 bg-slate-950/50 p-3 rounded-xl border border-white/5">
                      <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 block">Set Target Salary (LPA)</label>
                      <input 
                        type="number" 
                        min="0"
                        max="500"
                        placeholder="e.g. 45" 
                        step="0.5"
                        className="w-full bg-transparent text-xl font-bold text-white placeholder-slate-700 focus:outline-none border-b border-indigo-500/50 pb-1"
                        onChange={(e) => {
                          const target = Number(e.target.value) * 100000;
                          if(target > results.predictedMarketSalary) {
                            // Auto-select skills to reach target
                            let currentTotal = results.predictedMarketSalary;
                            const newTargets = [];
                            for(const skill of results.missingSkills || []) {
                              if(currentTotal < target) {
                                newTargets.push(skill);
                                currentTotal += skill.salaryBoost;
                              }
                            }
                            setTargetSkills(newTargets);
                          } else {
                            setTargetSkills([]);
                          }
                        }}
                      />
                      <p className="text-[10px] text-slate-500 mt-2">Enter a goal, and we will auto-select the skills required to reach it.</p>
                    </div>
                    
                    <div className="space-y-3">
                      {results.missingSkills?.slice(0, Math.max(3, targetSkills.length > 0 ? targetSkills.length + 1 : 3)).map((skill, idx) => {
                        const isSelected = targetSkills.some(s => s.name === skill.name);
                        return (
                          <div 
                            key={idx}
                            onClick={() => {
                              if(isSelected) {
                                setTargetSkills(targetSkills.filter(s => s.name !== skill.name));
                              } else {
                                setTargetSkills([...targetSkills, skill]);
                              }
                            }}
                            className={`cursor-pointer p-3 rounded-xl border flex items-center gap-3 transition-all ${isSelected ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-slate-950/50 border-white/5 hover:border-white/10'}`}
                          >
                            <div className={`w-5 h-5 rounded flex items-center justify-center border ${isSelected ? 'bg-indigo-500 border-indigo-500' : 'border-slate-600'}`}>
                              {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <div className="flex-1">
                              <div className={`font-medium text-sm ${isSelected ? 'text-indigo-300' : 'text-slate-300'}`}>{skill.name}</div>
                            </div>
                            <div className="text-emerald-400 text-sm font-semibold">
                              +₹{Math.round(skill.salaryBoost).toLocaleString('en-IN')}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Charts & Analysis */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* City Salary Heatmap Proxy */}
                  <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl relative overflow-x-auto">
                    <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                       City-wise Benchmark Comparisons <span className="text-xs font-normal text-slate-400 px-2 py-1 rounded bg-white/5">For {formData.currentLevel}</span>
                    </h3>
                    <div className="w-full h-[250px] flex items-end justify-around gap-2 pt-10 border-b border-slate-700/50 pb-2">
                        {results.city_salary_map?.map((entry, index) => {
                          const maxSal = Math.max(...results.city_salary_map.map(d => d.salary));
                          const heightPct = (entry.salary / maxSal) * 100;
                          const isCurrent = entry.city === formData.location;
                          return (
                            <div key={index} className="flex flex-col items-center justify-end h-full group relative w-full">
                              <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-slate-800 text-white text-xs py-1 px-2 rounded font-mono whitespace-nowrap z-10 z-20">
                                ₹{(entry.salary / 100000).toFixed(1)}L
                              </div>
                              <motion.div 
                                initial={{ height: 0 }} animate={{ height: `${heightPct}%` }} transition={{ duration: 1, delay: index * 0.1 }}
                                className={`w-full max-w-[40px] rounded-t-lg ${isCurrent ? 'bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-slate-700 hover:bg-slate-600'} transition-colors relative`}
                              >
                                {isCurrent && <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-indigo-400 bg-indigo-900/50 px-2 py-0.5 rounded-full">YOU</div>}
                              </motion.div>
                              <span className={`text-[10px] sm:text-xs mt-3 text-center truncate w-full px-1 ${isCurrent ? 'text-indigo-300 font-bold' : 'text-slate-400'}`}>{entry.city}</span>
                            </div>
                          )
                        })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Salary Growth Path (Multi-line proxy using dual bars) */}
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl overflow-x-auto flex flex-col">
                      <div className="flex justify-between items-start mb-6">
                        <h3 className="text-lg font-semibold">5-Yr Salary Growth Path</h3>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-1 text-[10px] text-slate-400"><div className="w-2 h-2 bg-slate-700 rounded-full"/> Base Track</div>
                          <div className="flex items-center gap-1 text-[10px] text-emerald-400"><div className="w-2 h-2 bg-emerald-400 rounded-full"/> Upskill Track</div>
                        </div>
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-end w-full min-h-[160px] relative">
                        <div className="absolute inset-0 border-b border-l border-slate-700/50 flex flex-col justify-between pb-6">
                           <div className="w-full h-px bg-white/5 border-dashed" />
                           <div className="w-full h-px bg-white/5 border-dashed" />
                           <div className="w-full h-px bg-white/5 border-dashed" />
                        </div>
                        <div className="flex items-end justify-between h-full relative z-10 px-2 pb-1 gap-2">
                          {results.skill_roi_timeline?.map((entry, index) => {
                            // Calculate proper maximal ceiling dynamically without an arbitrary 1.5x constraint
                            const maxVal = Math.max(
                              results.predictedMarketSalary * 1.2, 
                              Math.max(...results.skill_roi_timeline.map(e => results.predictedMarketSalary + e.roi)) * 1.05
                            );
                            const baseHeight = (results.predictedMarketSalary / maxVal) * 100;
                            const upskillVal = results.predictedMarketSalary + entry.roi;
                            const upskillHeight = (upskillVal / maxVal) * 100;
                            
                            return (
                              <div key={index} className="flex flex-col items-center justify-end h-full relative group flex-1">
                                <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-900/90 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-20">
                                  ₹{(upskillVal / 100000).toFixed(1)}L
                                </div>
                                <div className="flex items-end gap-1 w-full justify-center h-full">
                                  {/* Base track bar */}
                                  <motion.div 
                                    initial={{ height: 0 }} animate={{ height: `${baseHeight}%` }} transition={{ duration: 0.8 }}
                                    className="w-1/3 max-w-[12px] rounded-t-sm bg-slate-700"
                                  />
                                  {/* Upskill track bar */}
                                  <motion.div 
                                    initial={{ height: 0 }} animate={{ height: `${upskillHeight}%` }} transition={{ duration: 0.8, delay: index * 0.15 }}
                                    className="w-1/3 max-w-[12px] rounded-t-sm bg-gradient-to-t from-emerald-600 to-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.3)] relative"
                                  />
                                </div>
                                <span className="text-[10px] text-slate-400 mt-3">{entry.year}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Negotiation Playbook */}
                    <div className="bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-xl flex flex-col relative overflow-hidden group">
                      <div className="absolute -right-4 -bottom-4 opacity-5 rotate-12">
                        <TrendingUp className="w-48 h-48" />
                      </div>
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-indigo-400" />
                        Negotiation Playbook
                      </h3>
                      
                      <div className="space-y-4 relative z-10 flex-1 overflow-y-auto pr-1">
                        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                          <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wide mb-1">HR Objection:</p>
                          <p className="text-xs text-slate-300 italic">"Our budget for this role is capped at ₹{Math.round(results.currentSalary/100000)} Lakhs."</p>
                          <div className="w-full h-px bg-slate-800 my-2" />
                          <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide mb-1">Your Rebuttal:</p>
                          <p className="text-xs text-slate-200">"Given my {formData.experience} years of {formData.selectedSkills.slice(0,2).join(' and ')} expertise, the current market data in {formData.location} benchmarks this at ₹{(results.predictedMarketSalary/100000).toFixed(1)}L. I am looking for a package aligned with market value."</p>
                        </div>
                        
                        <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3">
                          <p className="text-[10px] font-bold text-rose-400 uppercase tracking-wide mb-1">HR Objection:</p>
                          <p className="text-xs text-slate-300 italic">"We can max out at ₹{Math.round((results.predictedMarketSalary*0.8)/100000)}L fixed, plus variables."</p>
                          <div className="w-full h-px bg-slate-800 my-2" />
                          <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-wide mb-1">Your Rebuttal:</p>
                          <p className="text-xs text-slate-200">"If fixed base is constrained, I am open to discussing a solid signing bonus or RSUs to bridge the gap to the ₹{(results.predictedMarketSalary/100000).toFixed(1)}L benchmark."</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default SkillSyncApp;