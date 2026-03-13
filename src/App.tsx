import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  BarChart3, 
  Layers, 
  Zap, 
  Users, 
  Globe, 
  ChevronRight, 
  Menu, 
  X,
  TrendingUp,
  PieChart,
  Activity,
  Search,
  Bell
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
  { name: 'Jul', value: 1100 },
];

const barData = [
  { name: 'A', value: 45 },
  { name: 'B', value: 52 },
  { name: 'C', value: 38 },
  { name: 'D', value: 65 },
  { name: 'E', value: 48 },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-brand-black selection:bg-brand-orange selection:text-white">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "bg-brand-black/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center">
              <Layers className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">Cynthia Consult</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Analytics', 'Booking', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-4 mr-4 border-r border-white/10 pr-4">
              <button className="text-zinc-400 hover:text-white transition-colors">
                <Search size={18} />
              </button>
              <button className="text-zinc-400 hover:text-white transition-colors relative">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-orange rounded-full" />
              </button>
            </div>
            <button className="text-sm font-medium text-white px-6 py-2.5 rounded-full border border-white/10 hover:bg-white/5 transition-all">
              Login
            </button>
            <button className="text-sm font-medium bg-white text-black px-6 py-2.5 rounded-full hover:bg-zinc-200 transition-all">
              Get Started
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {['Services', 'Analytics', 'Booking', 'About'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-2xl font-bold border-b border-white/5 pb-4">
                  {item}
                </a>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <button className="w-full bg-white text-black py-4 rounded-2xl font-bold">Get Started</button>
                <button className="w-full border border-white/10 py-4 rounded-2xl font-bold">Login</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider mb-6">
                  <Zap size={14} />
                  <span>Next-Gen Analytics Platform</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8 tracking-tight">
                  Analytics that <br />
                  <span className="text-zinc-500">drives your</span> business.
                </h1>
                <p className="text-lg text-zinc-400 max-w-lg mb-10 leading-relaxed">
                  Cynthia Consult provides deep insights and strategic consulting for modern digital businesses. Scale faster with data-backed decisions.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-brand-orange text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform group">
                    Start Free Trial
                    <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <button className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-bold border border-white/5 hover:bg-zinc-800 transition-all">
                    View Demo
                  </button>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="aspect-[4/5] rounded-[2.5rem] overflow-hidden glass bg-zinc-900 relative z-10"
              >
                <img 
                  src="https://i.postimg.cc/850ZW8V3/IMG-20260311-WA0005-1.jpg" 
                  alt="Cynthia Consult Hero" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Strategic Consulting</span>
                  </div>
                  <p className="text-xl font-bold">Expert Guidance for Digital Growth</p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bento Grid Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-20">
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 bento-card flex flex-col justify-between bg-zinc-900/50"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 flex items-center justify-center mb-6">
                  <BarChart3 className="text-brand-orange" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Advanced Data Visualization</h3>
                <p className="text-zinc-400 leading-relaxed">
                  Turn complex datasets into actionable insights with our intuitive dashboard builder. Custom widgets for every metric.
                </p>
              </div>
              <div className="mt-10 flex items-center gap-2 text-brand-orange font-bold text-sm cursor-pointer group">
                Explore Features <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bento-card flex flex-col items-center justify-center text-center bg-zinc-900/50"
            >
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full border-4 border-brand-orange/20 border-t-brand-orange animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold">99%</span>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">Uptime</h3>
              <p className="text-sm text-zinc-500">Enterprise reliability guaranteed</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bento-card bg-brand-orange text-white border-none"
            >
              <div className="flex flex-col h-full justify-between">
                <Globe size={32} className="mb-6 opacity-80" />
                <div>
                  <h3 className="text-2xl font-bold mb-2">Global Reach</h3>
                  <p className="text-white/80 text-sm">
                    Consulting for businesses across 40+ countries.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bento-card bg-zinc-900/50"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-black bg-zinc-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <span className="text-xs font-bold text-zinc-500">+2k Users</span>
              </div>
              <h3 className="text-xl font-bold mb-2">Trusted by Teams</h3>
              <p className="text-sm text-zinc-400">Join the community of data-driven leaders.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 lg:col-span-3 bento-card bg-zinc-900/50 overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-3xl font-bold mb-4">Strategic Consulting</h3>
                  <p className="text-zinc-400 mb-6">
                    Our experts don't just give you tools; we build the strategy that makes them effective. From market analysis to operational efficiency.
                  </p>
                  <ul className="space-y-3">
                    {['Market Entry Strategy', 'Operational Optimization', 'Data Governance'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="h-48 bg-white/5 rounded-2xl p-4 flex items-end gap-2">
                  {barData.map((d, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${d.value}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex-1 bg-brand-orange/40 rounded-t-lg relative group"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-800 text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {d.value}%
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Services Section */}
          <section id="services" className="mt-32 mb-20 scroll-mt-24">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:w-1/2"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider mb-6">
                  <span>Our Expertise</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                  Tailored Solutions <br /> 
                  <span className="text-zinc-500">for Modern</span> Enterprises.
                </h2>
                <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
                  We provide a comprehensive suite of services designed to help your business thrive in the digital age. From deep-dive analytics to high-level strategic planning, we've got you covered.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { title: "Digital Strategy", icon: <Zap size={20} />, desc: "Building the roadmap for your digital future." },
                    { title: "Data Analytics", icon: <BarChart3 size={20} />, desc: "Unlocking insights from your business data." },
                    { title: "Market Research", icon: <Globe size={20} />, desc: "Understanding your audience and competition." },
                    { title: "Operational Excellence", icon: <Activity size={20} />, desc: "Streamlining processes for maximum efficiency." }
                  ].map((service, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-orange/30 transition-colors group">
                      <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center mb-4 text-brand-orange group-hover:scale-110 transition-transform">
                        {service.icon}
                      </div>
                      <h4 className="font-bold mb-2">{service.title}</h4>
                      <p className="text-xs text-zinc-500 leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:w-1/2 relative"
              >
                <div className="aspect-square rounded-[3rem] overflow-hidden bento-card p-0 border-none relative z-10">
                  <img 
                    src="https://i.postimg.cc/fTTby6RP/IMG-20260311-WA0003-1.jpg" 
                    alt="Cynthia Consult Services" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative glow */}
                <div className="absolute inset-0 bg-brand-orange/20 blur-[100px] rounded-full -z-0 opacity-50" />
                
                <div className="absolute -top-10 -right-10 glass p-8 rounded-3xl z-20 hidden md:block max-w-[240px]">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Live Consulting</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">
                    "Our approach is data-driven but human-centered. We focus on results that matter."
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Stats Bar */}
          <div className="py-12 border-y border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {[
              { label: 'Active Clients', val: '500+' },
              { label: 'Data Points', val: '1.2B' },
              { label: 'Success Rate', val: '94%' },
              { label: 'ROI Average', val: '3.5x' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold mb-1">{stat.val}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[3rem] bg-gradient-to-br from-brand-orange to-orange-700 p-12 md:p-20 text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white blur-3xl rounded-full -ml-32 -mt-32" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-black blur-3xl rounded-full -mr-32 -mb-32" />
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">
              Ready to transform <br /> your business?
            </h2>
            <p className="text-lg text-white/80 max-w-xl mx-auto mb-12 relative z-10">
              Join hundreds of companies using Cynthia Consult to unlock their full potential.
            </p>
            <div className="flex flex-wrap justify-center gap-4 relative z-10">
              <button className="bg-white text-black px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform">
                Get Started Now
              </button>
              <button className="bg-black/20 backdrop-blur-md text-white px-10 py-5 rounded-2xl font-bold text-lg border border-white/20 hover:bg-black/30 transition-all">
                Contact Sales
              </button>
            </div>
          </motion.div>

          {/* Analytics Section - Coming Soon */}
          <section id="analytics" className="mt-32 scroll-mt-24">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bento-card bg-zinc-900/30 border-white/5 p-12 md:p-24 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 blur-[100px] rounded-full -mr-32 -mt-32" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-widest mb-8 animate-pulse">
                  <Activity size={14} />
                  <span>Coming Soon</span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                  Advanced <span className="text-zinc-500">Analytics</span> Dashboard
                </h2>
                
                <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
                  We are building a powerful, real-time analytics platform to give you deeper insights into your business performance. Stay tuned for the ultimate data experience.
                </p>
                
                <div className="mt-12 flex justify-center">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-brand-black bg-zinc-800 flex items-center justify-center overflow-hidden">
                        <img src={`https://picsum.photos/seed/analytics${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                      </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-brand-black bg-brand-orange flex items-center justify-center text-xs font-bold">
                      +50
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-xs text-zinc-600 font-medium uppercase tracking-widest">Early access members waiting</p>
              </div>
            </motion.div>
          </section>

          {/* Booking & Appointment Section */}
          <section id="booking" className="mt-32 mb-20 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider mb-6">
                  <span>Schedule a Consultation</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                  Book Your <br /> 
                  <span className="text-zinc-500">Strategic</span> Session.
                </h2>
                
                <div className="bento-card bg-zinc-900/50 p-6 md:p-10">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Calendar UI */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-6">
                        <h4 className="font-bold">March 2026</h4>
                        <div className="flex gap-2">
                          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                            <ChevronRight size={16} className="rotate-180" />
                          </button>
                          <button className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-7 gap-2 mb-2">
                        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                          <div key={day} className="text-[10px] font-bold text-zinc-600 text-center uppercase tracking-widest">
                            {day}
                          </div>
                        ))}
                      </div>
                      
                      <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: 31 }).map((_, i) => {
                          const day = i + 1;
                          const isToday = day === 13;
                          const isSelected = day === 15;
                          const isPast = day < 13;
                          
                          return (
                            <button 
                              key={i}
                              disabled={isPast}
                              className={cn(
                                "aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all",
                                isToday && "border border-brand-orange text-brand-orange",
                                isSelected && "bg-brand-orange text-white shadow-lg shadow-brand-orange/20",
                                !isSelected && !isToday && !isPast && "hover:bg-white/5",
                                isPast && "text-zinc-800 cursor-not-allowed"
                              )}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div className="w-full md:w-48 space-y-3">
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Available Slots</p>
                      {['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'].map((time, i) => (
                        <button 
                          key={time}
                          className={cn(
                            "w-full py-3 rounded-xl border text-sm font-medium transition-all",
                            i === 1 ? "bg-brand-orange border-brand-orange text-white" : "border-white/10 hover:border-white/20 hover:bg-white/5"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                      <button className="w-full mt-6 bg-white text-black py-4 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all">
                        Confirm Booking
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="lg:col-span-5 relative"
              >
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden glass bg-zinc-900 relative z-10">
                  <img 
                    src="https://i.postimg.cc/850ZW8V3/IMG-20260311-WA0005-1.jpg" 
                    alt="Booking and Appointment" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 glass p-8 rounded-3xl z-20 max-w-[200px]">
                  <div className="w-10 h-10 rounded-full bg-brand-orange/20 flex items-center justify-center mb-4">
                    <Activity className="text-brand-orange" size={20} />
                  </div>
                  <p className="text-sm font-bold mb-1">Instant Confirmation</p>
                  <p className="text-xs text-zinc-500">Get your meeting link immediately after booking.</p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="mt-32 mb-20 scroll-mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-5 relative"
              >
                <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden bento-card p-0 border-none relative z-10">
                  <img 
                    src="https://i.postimg.cc/850ZW8V3/IMG-20260311-WA0005-1.jpg" 
                    alt="Cynthia Edutie Idugboe" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-orange rounded-3xl -z-0 blur-2xl opacity-30" />
                <div className="absolute -top-6 -left-6 w-24 h-24 border border-brand-orange/30 rounded-full -z-0" />
                
                <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl z-20">
                  <p className="text-brand-orange font-bold text-sm uppercase tracking-widest mb-1">Founder & CEO</p>
                  <h3 className="text-xl font-bold">Cynthia Edutie Idugboe</h3>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-7"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-bold uppercase tracking-wider mb-6">
                  <span>The Visionary Behind Cynthia Consult</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                  Driving Innovation <br /> 
                  <span className="text-zinc-500">Through Strategic</span> Insight.
                </h2>
                <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
                  Cynthia Edutie Idugboe is a seasoned digital business strategist with a passion for transforming complex data into clear, actionable growth paths. With years of experience in the consulting landscape, she founded Cynthia Consult to bridge the gap between raw analytics and real-world business success.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-orange" />
                      Our Mission
                    </h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">
                      To empower digital-first enterprises with the analytical precision and strategic foresight needed to dominate their respective markets.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-xl font-bold flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-orange" />
                      Our Values
                    </h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">
                      Integrity, transparency, and a relentless focus on ROI. We believe that data is only as good as the results it produces.
                    </p>
                  </div>
                </div>
                
                <div className="mt-12 flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold">10+</span>
                    <span className="text-xs text-zinc-600 uppercase font-bold tracking-widest">Years Exp</span>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div className="flex flex-col">
                    <span className="text-2xl font-bold">150+</span>
                    <span className="text-xs text-zinc-600 uppercase font-bold tracking-widest">Projects</span>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <button className="ml-auto bg-white text-black px-6 py-3 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all">
                    Read Full Bio
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="mt-20 mb-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's build something <span className="text-brand-orange">extraordinary</span>.</h2>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                  Ready to scale your digital presence? Our consultants are standing by to help you navigate the complex world of business analytics.
                </p>
                
                <div className="space-y-6">
                  {[
                    { icon: <Globe className="text-brand-orange" />, title: "Global Support", desc: "Available 24/7 for enterprise clients" },
                    { icon: <Users className="text-brand-orange" />, title: "Expert Team", desc: "Consultants with 10+ years experience" },
                    { icon: <Zap className="text-brand-orange" />, title: "Fast Onboarding", desc: "Get started in less than 48 hours" }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-sm text-zinc-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bento-card bg-zinc-900/50"
              >
                <form 
                  action="https://formspree.io/f/mpqydekj" 
                  method="POST"
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Subject</label>
                    <select 
                      name="subject"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors appearance-none"
                    >
                      <option className="bg-brand-black">General Inquiry</option>
                      <option className="bg-brand-black">Business Consulting</option>
                      <option className="bg-brand-black">Analytics Platform</option>
                      <option className="bg-brand-black">Partnership</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Message</label>
                    <textarea 
                      name="message"
                      required
                      rows={4}
                      placeholder="How can we help you?"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-orange transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    Send Message
                    <ArrowUpRight size={18} />
                  </button>
                </form>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950 pt-20 pb-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center">
                  <Layers className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-bold">Cynthia Consult</span>
              </div>
              <p className="text-zinc-500 max-w-sm leading-relaxed">
                Empowering digital businesses with precision analytics and strategic consulting services. Built for the future of commerce.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Platform</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#analytics" className="hover:text-white transition-colors">Analytics</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Consulting</a></li>
                <li><a href="#booking" className="hover:text-white transition-colors">Booking</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/5 gap-6">
            <p className="text-xs text-zinc-600">
              © 2026 Cynthia Consult. All rights reserved.
            </p>
            <div className="flex gap-8 text-xs text-zinc-600">
              <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-400">Terms of Service</a>
              <a href="#" className="hover:text-zinc-400">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
