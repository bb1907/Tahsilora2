import { motion } from 'motion/react';
import { ArrowRight, Link as LinkIcon, RefreshCw, BarChart, ShieldCheck, Repeat, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="page-container"
    >
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden px-8 bg-[#fafbfc] border-b border-gray-100">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#635bff]/5 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="font-display text-5xl lg:text-[4.5rem] leading-[1.05] font-extrabold text-[#0a2540] tracking-tight mb-8">
                Finansal <br/>
                Gücünüzü <br/>
                <span className="text-[#635bff]">Tek Kanaldan</span> <br/>
                Yönetin.
              </h1>
              <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-lg">
                Tahsilora ile tüm ödeme kanallarını tek bir API ile entegre edin. Akıllı yönlendirme ve global ağımızla her ödemede başarıyı yakalayın.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Link to="/demo" className="bg-[#635bff] hover:bg-[#5851eb] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-[#635bff]/20 transition-all flex items-center justify-center">
                  Şimdi Başlayın
                </Link>
                <Link to="/urunler" className="text-[#0a2540] font-semibold text-lg flex items-center gap-2 hover:text-[#635bff] transition-colors">
                  Nasıl Çalışır? <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
          
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative z-10 w-full"
            >
              {/* Harika kodlanmış dashboard görünümü (Görsel yerine) */}
              <div className="w-full bg-white rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-gray-200 overflow-hidden flex flex-col pointer-events-none">
                
                {/* Browser Header (Chrome style) */}
                <div className="bg-[#f2f4f7] px-3 py-2 flex flex-col gap-2 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5 px-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
                      <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
                    </div>
                    <div className="bg-white rounded-t-lg px-4 py-1.5 flex items-center gap-2 min-w-[140px] border-x border-t border-gray-200 relative top-[9px]">
                      <div className="w-3.5 h-3.5 bg-[#0a2540] rounded-sm flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 6h16M4 12h16m-7 6h7"/></svg>
                      </div>
                      <span className="text-[10px] font-medium text-gray-700">Tahsilora</span>
                      <div className="w-4 h-4 ml-auto hover:bg-gray-100 rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
                      </div>
                    </div>
                    <div className="w-6 h-6 hover:bg-gray-200 rounded-full flex items-center justify-center ml-1">
                      <svg className="w-3.5 h-3.5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="flex gap-2 text-gray-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
                      <svg className="w-4 h-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                    </div>
                    <div className="bg-white flex-1 rounded-full px-4 py-1.5 text-[11px] text-gray-600 flex items-center gap-2 border border-gray-200 shadow-sm">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" /></svg>
                      tahsilora.com
                    </div>
                    <div className="flex gap-2">
                       <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
                    </div>
                  </div>
                </div>

                {/* Dashboard App */}
                <div className="flex h-[420px] bg-white">
                  
                  {/* Left Sidebar */}
                  <div className="w-[140px] xl:w-[150px] bg-[#1a1f36] flex flex-col py-4 px-3 shrink-0">
                    <div className="flex items-center gap-2 font-display text-white mb-6 px-1">
                      <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
                        <svg className="w-4 h-4 text-[#1a1f36]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M4 6h16M4 12h16m-7 6h7"/></svg>
                      </div>
                      <span className="font-extrabold text-[13px] tracking-tight">Tahsilora</span>
                    </div>

                    <div className="space-y-1">
                      <div className="px-2.5 py-1.5 bg-[#ffffff]/10 text-white rounded text-[11px] font-medium flex items-center gap-2">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                         Dashboard
                      </div>
                      <div className="px-2.5 py-1.5 text-gray-400 text-[11px] font-medium flex items-center gap-2">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                         Payments
                      </div>
                      <div className="px-2.5 py-1.5 text-gray-400 text-[11px] font-medium flex items-center gap-2">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                         Customers
                      </div>
                      <div className="px-2.5 py-1.5 text-gray-400 text-[11px] font-medium flex items-center gap-2">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                         Analytics
                      </div>
                      <div className="px-2.5 py-1.5 text-gray-400 text-[11px] font-medium flex items-center gap-2">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                         Reporting
                      </div>
                      <div className="px-2.5 py-1.5 text-gray-400 text-[11px] font-medium flex items-center gap-2">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                         Team
                      </div>
                      <div className="px-2.5 py-1.5 text-gray-400 text-[11px] font-medium flex items-center gap-2 mt-4">
                         <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                         Settings
                      </div>
                    </div>
                  </div>

                  {/* Main Panel Content */}
                  <div className="flex-1 bg-[#f4f5f7] flex flex-col">
                    
                    {/* Topbar */}
                    <div className="bg-white border-b border-gray-200 px-5 py-2 flex justify-between items-center h-12 shrink-0">
                      <div className="relative w-36 xl:w-48">
                         <svg className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                         <input type="text" placeholder="Search" className="w-full bg-gray-50 border border-gray-200 rounded-md py-1 pl-8 pr-3 text-[11px] focus:outline-none" readOnly />
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="relative">
                           <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                           <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-white flex items-center justify-center text-[7px] font-bold border border-white">2</div>
                        </div>
                        <div className="flex items-center gap-2">
                           <img src="https://i.pravatar.cc/100?img=5" alt="Avatar" className="w-6 h-6 rounded-full" />
                           <span className="text-[11px] font-medium text-gray-700">Emily R.</span>
                           <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </div>
                      </div>
                    </div>

                    {/* Content inner padding */}
                    <div className="p-4 px-5 overflow-hidden flex flex-col gap-4">
                      
                      {/* Overview Header */}
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <h2 className="text-xl font-bold text-[#1a1f36] tracking-tight">Overview</h2>
                          <div className="border border-gray-200 bg-white rounded flex items-center gap-1.5 px-2 py-0.5 text-[10px] text-gray-600 font-medium">
                            Last 30 Days
                            <svg className="w-3 h-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                          </div>
                        </div>
                        <button className="bg-[#1a1f36] text-white px-3 py-1.5 rounded-lg text-[11px] font-medium hover:bg-[#2d334d]">New Payment</button>
                      </div>

                      {/* Top 3 Metric Cards */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm flex flex-col justify-between h-[65px]">
                          <div className="text-[10px] text-gray-500 font-medium flex items-center justify-between">
                            Gross Volume
                          </div>
                          <div className="flex items-end justify-between">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xl font-bold text-[#1a1f36] tracking-tight">$128,450.75</span>
                              <span className="text-[9px] text-emerald-500 font-medium">+18.2% <span className="text-gray-400">vs prev.</span></span>
                            </div>
                            {/* Blue Line Graph svg */}
                            <svg className="w-12 h-4 text-indigo-500" viewBox="0 0 50 15" fill="none"><path d="M0 12C5 12 8 4 15 8C22 12 25 2 30 5C35 8 40 2 45 6C48 8 50 0 50 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                          </div>
                        </div>
                        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm flex flex-col justify-between h-[65px]">
                          <div className="text-[10px] text-gray-500 font-medium flex items-center justify-between">
                            Net Volume
                          </div>
                          <div className="flex items-end justify-between">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xl font-bold text-[#1a1f36] tracking-tight">$115,820.30</span>
                              <span className="text-[9px] text-emerald-500 font-medium">+16.5% <span className="text-gray-400">vs prev.</span></span>
                            </div>
                            <svg className="w-12 h-4 text-emerald-500" viewBox="0 0 50 15" fill="none"><path d="M0 10C5 12 10 2 16 6C22 10 28 4 33 8C38 10 44 2 50 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                          </div>
                        </div>
                        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm flex flex-col justify-between h-[65px]">
                          <div className="text-[10px] text-gray-500 font-medium flex items-center justify-between">
                            Active Customers
                          </div>
                          <div className="flex items-end justify-between">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xl font-bold text-[#1a1f36] tracking-tight">1,482</span>
                              <span className="text-[9px] text-emerald-500 font-medium">+9.1% <span className="text-gray-400">vs prev.</span></span>
                            </div>
                            <svg className="w-12 h-4 text-indigo-800" viewBox="0 0 50 15" fill="none"><path d="M0 14C5 8 8 10 12 6C16 2 20 8 26 8C32 8 36 2 40 4C45 6 48 2 50 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                          </div>
                        </div>
                      </div>

                      {/* Main Chart Card */}
                      <div className="bg-white rounded-xl p-3 pb-0 border border-gray-100 shadow-sm flex flex-col h-[110px] relative overflow-hidden">
                        <div className="text-[10px] text-[#1a1f36] font-bold mb-1">Volume Growth (Last 30 Days)</div>
                        {/* Chart background elements */}
                        <div className="absolute inset-0 top-6">
                           {/* y-axis labels */}
                           <div className="absolute left-2 top-2 text-[8px] text-gray-400">$8k</div>
                           <div className="absolute left-2 top-[30%] text-[8px] text-gray-400">$6k</div>
                           <div className="absolute left-2 top-[60%] text-[8px] text-gray-400">$4k</div>
                           <div className="absolute left-2 top-[85%] text-[8px] text-gray-400">$2k</div>
                           <div className="absolute left-2 bottom-4 text-[8px] text-gray-400">$0</div>
                           
                           {/* x-axis labels */}
                           <div className="absolute bottom-1 left-2 flex justify-between w-full pr-4 px-8 text-[8px] text-gray-400">
                              <span>Jun 1</span>
                              <span>Jun 5</span>
                              <span>Jun 10</span>
                              <span>Jun 13</span>
                              <span>Jun 15</span>
                              <span>Jun 17</span>
                              <span>Jun 22</span>
                              <span>Jun 25</span>
                              <span>Jun 27</span>
                              <span>Jun 30</span>
                           </div>

                           {/* grid lines */}
                           <div className="absolute left-8 right-2 top-3 border-t border-gray-100 border-dashed"></div>
                           <div className="absolute left-8 right-2 top-[32%] border-t border-gray-100 border-dashed"></div>
                           <div className="absolute left-8 right-2 top-[62%] border-t border-gray-100 border-dashed"></div>
                           <div className="absolute left-8 right-2 top-[87%] border-t border-gray-100 border-dashed"></div>

                           {/* Chart Fill svg */}
                           <svg className="absolute bottom-4 left-8 w-[calc(100%-40px)] h-[80px]" preserveAspectRatio="none" viewBox="0 0 100 100">
                              <defs>
                                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#1a1f36" stopOpacity="0.4" />
                                  <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
                                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
                                </linearGradient>
                              </defs>
                              <path 
                                d="M0,90 Q15,80 30,70 T50,55 T70,40 T90,30 L100,20 L100,100 L0,100 Z" 
                                fill="url(#chartGrad)" 
                              />
                              <path 
                                d="M0,90 Q15,80 30,70 T50,55 T70,40 T90,30 L100,20" 
                                fill="none" 
                                stroke="#1a1f36" 
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                           </svg>
                        </div>
                      </div>

                      {/* Transactions Table Card */}
                      <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex-1 flex flex-col overflow-hidden">
                        <div className="px-3 py-2 text-[10px] text-[#1a1f36] font-bold border-b border-gray-100">Recent Transactions</div>
                        <div className="px-3 py-1.5 grid grid-cols-7 text-[8px] font-bold text-gray-400 border-b border-gray-50 bg-[#fafbfc]">
                          <div className="col-span-1">ID</div>
                          <div className="col-span-1">Date</div>
                          <div className="col-span-1">Customer</div>
                          <div className="col-span-2">Description</div>
                          <div className="col-span-1">Status</div>
                          <div className="col-span-1 border-gray-100">Amount</div>
                        </div>
                        
                        <div className="overflow-y-hidden max-h-[80px]">
                          {[1,2,3].map((_, i) => (
                             <div key={i} className="px-3 py-1.5 grid grid-cols-7 items-center text-[9px] border-b border-gray-50">
                               <div className="col-span-1 text-gray-500">T-10943</div>
                               <div className="col-span-1 text-[#1a1f36]">June 30, 2024</div>
                               <div className="col-span-1">
                                  <div className="font-medium text-[#1a1f36]">Jane Doe</div>
                                  <div className="text-gray-400 text-[7px]">jane.d@email.com</div>
                               </div>
                               <div className="col-span-2 text-gray-500">Order #4501</div>
                               <div className="col-span-1">
                                  <span className="bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-medium border border-emerald-100/50">Succeeded</span>
                               </div>
                               <div className="col-span-1 font-bold text-[#1a1f36]">$185.00</div>
                             </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#635bff]/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-12 bg-white overflow-hidden border-b border-gray-50 relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-8 mb-10">
          <p className="text-center font-bold text-[11px] text-gray-400 uppercase tracking-[0.2em]">
            ANLAŞMALI BANKALARIMIZ VE ÖDEME KURULUŞLARI
          </p>
        </div>
        <div className="flex w-[200%] md:w-[150%] xl:w-[120%] gap-16 pr-16 animate-marquee items-center opacity-30 justify-center">
          {['AKBANK', 'GARANTİ BBVA', 'İŞ BANKASI', 'YAPI KREDİ', 'VAKIFBANK', 'ZİRAAT BANKASI', 'QNB FİNANSBANK', 'TEB', 'HALKBANK', 'DENİZBANK', 'KUVEYT TÜRK', 'ALBARAKA TÜRK'].map((bank, i) => (
             <div key={i} className="flex items-center gap-3 whitespace-nowrap">
               <div className="w-8 h-8 bg-gray-100 rounded text-[9px] flex items-center justify-center font-bold text-gray-500">{bank.substring(0,2)}</div>
               <span className="text-2xl font-display font-black text-[#0a2540]">{bank}</span>
             </div>
          ))}
        </div>
      </section>

      {/* References Section */}
      <section className="py-32 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#0a2540] tracking-tight mb-4">
                Türkiye'nin devleri Tahsilora ile büyüyor.
              </h2>
              <p className="text-lg text-[#425466] leading-relaxed">
                En karmaşık ödeme süreçlerini Tahsilora'nın esnek altyapısına emanet eden yüzlerce mutlu işletmeden bazıları.
              </p>
            </div>
            <Link to="/referanslar" className="text-[#635bff] font-semibold flex items-center gap-2 hover:gap-3 transition-all whitespace-nowrap mb-2">
              Tüm başarı hikayelerini oku <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Arpay', 'Craftgate', 'PayTR', 'Finrota', 'Beymen', 'Spotify', 'Amazon', 'Trendyol', 'Hepsiburada', 'Getir', 'Nike', 'Migros'].map((brand, i) => (
              <div key={i} className="bg-[#fafbfc] rounded-3xl h-[100px] flex items-center justify-center border border-transparent shadow-sm shadow-gray-100/50 hover:shadow-md transition-all group cursor-default">
                <span className="font-bold text-gray-700 text-xl group-hover:scale-105 transition-transform">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Network Section */}
      <section className="py-32 bg-white border-b border-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="z-10">
            <div className="w-12 h-12 bg-indigo-50 text-[#635bff] rounded-xl flex items-center justify-center mb-8">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
            </div>
            <h2 className="font-display text-4xl lg:text-6xl font-extrabold text-[#0a2540] tracking-tight mb-6 leading-[1.1]">
              Tek entegrasyonla <br/>
              <span className="text-[#635bff]">tüm dünyaya</span> açılın.
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-lg">
              Karmaşık sınır ötesi ödeme süreçlerini biz yönetiyoruz. 135'ten fazla para birimi, onlarca yerel ödeme yöntemi ve akıllı vergi hesaplamaları ile global büyümeyi otomatiğe bağlayın.
            </p>
            <ul className="space-y-5">
              {['Düşük gecikmeli küresel ağ', 'Yerel ödeme yöntemleri desteği', 'Otomatik kur dönüşümü', 'Gelişmiş fraud koruması'].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-[#0a2540] font-medium text-lg">
                  <div className="w-6 h-6 rounded-full border border-emerald-500/30 bg-emerald-50 flex items-center justify-center shrink-0">
                    <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative flex justify-center lg:justify-end z-10 mt-10 lg:mt-0">
            <div className="relative">
               <img 
                 src="/global-network.png" 
                 alt="Tüm dünyaya açılın" 
                 className="w-[650px] max-w-full h-auto drop-shadow-2xl rounded-[2.5rem]"
                 onError={(e) => {
                   (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1472&auto=format&fit=crop';
                 }}
               />
               <div className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-2xl shadow-gray-200/50 border border-gray-100 backdrop-blur-sm bg-white/95">
                 <div className="text-[10px] font-bold text-[#425466] uppercase tracking-widest mb-1.5">GLOBAL HACİM</div>
                 <div className="text-3xl font-black text-[#0a2540] whitespace-nowrap">₺14.2B+ <span className="text-sm font-bold text-emerald-500 tracking-wide">/ yıl</span></div>
               </div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#635bff]/5 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-32 bg-[#fafbfc]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl lg:text-5xl font-extrabold text-[#0a2540] tracking-tight mb-6">
              Her boyutta işletme için Ora ürün ailesi.
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed">
              Startuplardan global holdinglere kadar, Tahsilora'nın esnek altyapısı her ihtiyaca uyum sağlar.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "OraPay",
                desc: "Ödeme alma altyapısı. Dönüşüm oranı optimize edilmiş, dünya standartlarında ödeme sayfaları.",
                icon: <svg className="w-9 h-9 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
                link: "Detayları Keşfedin"
              },
              {
                title: "OraGateway",
                desc: "Ödeme orkestrasyonu. Tüm finansal kanalları tek noktadan yönetin ve optimize edin.",
                icon: <svg className="w-9 h-9 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
                link: "Detayları Keşfedin"
              },
              {
                title: "OraHesap",
                desc: "Açık Bankacılık. Tüm banka hesaplarınızı tek panelde birleştirin ve ERP'nize aktarın.",
                icon: <svg className="w-9 h-9 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
                link: "Detayları Keşfedin"
              },
              {
                title: "OraLink",
                desc: "Ödeme linki. Kod yazmadan saniyeler içinde WhatsApp veya SMS ile ödeme alın.",
                icon: <svg className="w-9 h-9 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>,
                link: "Detayları Keşfedin"
              },
              {
                title: "OraShield",
                desc: "Fraud yönetimi. Makine öğrenmesi destekli gelişmiş dolandırıcılık koruması.",
                icon: <svg className="w-9 h-9 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
                link: "Detayları Keşfedin"
              },
              {
                title: "OraWallet",
                desc: "Dijital cüzdan entegrasyonu. Global ve yerel cüzdanları saniyeler içinde aktif edin.",
                icon: <svg className="w-9 h-9 text-[#635bff]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
                link: "Detayları Keşfedin"
              }
            ].map((prod, i) => (
              <div key={i} className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col items-start">
                <div className="mb-8">{prod.icon}</div>
                <h3 className="text-[22px] font-bold text-[#0a2540] mb-4">{prod.title}</h3>
                <p className="text-[#425466] leading-relaxed text-lg mb-8 flex-1">{prod.desc}</p>
                <Link to="/urunler" className="text-[#635bff] font-semibold flex items-center gap-2 hover:gap-3 transition-all mt-auto">
                  {prod.link} <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Developers Section */}
      <section className="py-32 bg-white border-b border-gray-50">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-display text-4xl lg:text-6xl font-extrabold text-[#0a2540] tracking-tight mb-6 leading-[1.1]">
              Geliştiriciler tarafından, <br/>
              <span className="text-[#635bff]">geliştiriciler için.</span>
            </h2>
            <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-lg">
              Tahsilora'nın API'ı, finansal sistemlerin karmaşıklığını modern bir arayüzle gizler. Dakikalar içinde entegre olun, saatler içinde canlıya geçin.
            </p>
            <Link to="/gelistiriciler" className="text-[#0a2540] font-semibold text-lg flex items-center gap-2 hover:text-[#635bff] transition-colors">
              Dokümantasyona Git <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="bg-[#0a2540] rounded-2xl overflow-hidden shadow-2xl">
            <div className="bg-[#1B1B3A] px-4 py-3 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
              <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
            </div>
            <div className="p-6 overflow-x-auto text-sm leading-relaxed">
<pre className="text-gray-300 font-mono">
<span className="text-[#ff7b72]">const</span> tahsilora = <span className="text-[#d2a8ff]">require</span>(<span className="text-[#a5d6ff]">'@tahsilora/sdk'</span>);

<span className="text-[#ff7b72]">await</span> tahsilora.<span className="text-[#79c0ff]">payments</span>.<span className="text-[#d2a8ff]">create</span>({`{`}
  <span className="text-[#79c0ff]">amount</span>: <span className="text-[#a5d6ff]">2000</span>,
  <span className="text-[#79c0ff]">currency</span>: <span className="text-[#a5d6ff]">'try'</span>,
  <span className="text-[#79c0ff]">payment_method</span>: <span className="text-[#a5d6ff]">'card'</span>,
  <span className="text-[#79c0ff]">confirm</span>: <span className="text-[#79c0ff]">true</span>
{`}`});
</pre>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#fafbfc]">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="font-display text-4xl lg:text-6xl font-extrabold text-[#0a2540] tracking-tight mb-6">
            Birlikte büyüyelim.
          </h2>
          <p className="text-xl text-[#425466] leading-relaxed mb-10 max-w-2xl mx-auto">
            Ödeme süreçlerinizdeki verimsizlikleri uzman ekibimizle birlikte çözmeye hazır mısınız?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/demo" className="bg-[#635bff] hover:bg-[#5851eb] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg shadow-[#635bff]/20 transition-all flex items-center justify-center">
              Hemen Başla
            </Link>
            <Link to="/iletisim" className="bg-white hover:bg-gray-50 text-[#0a2540] px-8 py-4 rounded-full font-semibold text-lg shadow-sm border border-gray-200 transition-all flex items-center justify-center">
              Satışla Görüşün
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
