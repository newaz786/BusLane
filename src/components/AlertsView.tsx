import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, Info, CheckCircle, Search, Mail, Bell, AppWindow, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { MOCK_ALERTS } from '../mockData';
import { ServiceAlert } from '../types';

export default function AlertsView() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'MAJOR' | 'MINOR' | 'GOOD'>('ALL');
  
  // Expand state - map of alert.id to boolean
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    'alert-1': true, // Keep first card expanded by default
  });

  // Subscribe state
  const [subEmail, setSubEmail] = useState('');
  const [subRoute, setSubRoute] = useState('42');
  const [subSuccess, setSubSuccess] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail) return;
    setSubSuccess(true);
    setTimeout(() => {
      setSubSuccess(false);
      setSubEmail('');
    }, 4000);
  };

  // Filter alerts based on active choice
  const filteredAlerts = MOCK_ALERTS.filter(alert => {
    if (activeFilter === 'ALL') return true;
    return alert.severity === activeFilter;
  });

  return (
    <div id="alerts-view" className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title block */}
      <div className="text-center md:text-left mb-10 border-b border-white/5 pb-6">
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-tighter font-black">
          Service Alerts <span className="text-[#FFD600]">&amp; Disruptions</span>
        </h1>
        <p className="font-body text-[#AAAAAA] mt-2 max-w-2xl text-xs sm:text-sm font-medium">
          Live feed of regional network network maintenance, detours/diversions, road events, and fleet schedules.
        </p>
      </div>

      {/* Filter Bar Segment */}
      <div className="flex flex-wrap items-center gap-2 mb-8 bg-[#111111] p-2 rounded-none border border-white/5 self-start inline-flex">
        <button
          onClick={() => setActiveFilter('ALL')}
          className={`px-4 py-2.5 text-xs font-body font-black uppercase tracking-widest rounded-none transition-all cursor-pointer ${
            activeFilter === 'ALL'
              ? 'bg-[#FFD600] text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          All Feeds ({MOCK_ALERTS.length})
        </button>
        <button
          onClick={() => setActiveFilter('MAJOR')}
          className={`px-4 py-2.5 text-xs font-body font-black uppercase tracking-widest rounded-none transition-all cursor-pointer ${
            activeFilter === 'MAJOR'
              ? 'bg-[#FFD600] text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          🔴 Major Disruptions ({MOCK_ALERTS.filter(a => a.severity==='MAJOR').length})
        </button>
        <button
          onClick={() => setActiveFilter('MINOR')}
          className={`px-4 py-2.5 text-xs font-body font-black uppercase tracking-widest rounded-none transition-all cursor-pointer ${
            activeFilter === 'MINOR'
              ? 'bg-[#FFD600] text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          🟡 Minor Delays ({MOCK_ALERTS.filter(a => a.severity==='MINOR').length})
        </button>
        <button
          onClick={() => setActiveFilter('GOOD')}
          className={`px-4 py-2.5 text-xs font-body font-black uppercase tracking-widest rounded-none transition-all cursor-pointer ${
            activeFilter === 'GOOD'
              ? 'bg-[#FFD600] text-black'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          🟢 Good Service ({MOCK_ALERTS.filter(a => a.severity==='GOOD').length})
        </button>
      </div>

      {/* Collapsible Alerts cards listing grid */}
      <div className="space-y-4 mb-20 max-w-4xl">
        <AnimatePresence mode="popLayout">
          {filteredAlerts.map((alert) => {
            const isExpanded = !!expandedCards[alert.id];
            
            // severity color style selection
            let severityIcon = <CheckCircle className="w-5 h-5 text-emerald-400" />;
            let alertBorderColor = 'border-l-4 border-gray-600 bg-[#111111]';
            let labelTag = 'bg-gray-800 text-gray-300';
            
            if (alert.severity === 'MAJOR') {
              severityIcon = <AlertTriangle className="w-5 h-5 text-red-400 animate-pulse" />;
              alertBorderColor = 'border-l-4 border-red-500 bg-[#1A1111]';
              labelTag = 'bg-red-950/45 text-red-300';
            } else if (alert.severity === 'MINOR') {
              severityIcon = <AlertTriangle className="w-5 h-5 text-amber-400" />;
              alertBorderColor = 'border-l-4 border-[#FFD600] bg-[#1A1A14]';
              labelTag = 'bg-amber-950/45 text-amber-300';
            }

            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={`overflow-hidden rounded-none border border-white/5 shadow-md transition-shadow ${alertBorderColor}`}
              >
                {/* Header item to trigger toggle expand */}
                <div
                  onClick={() => toggleExpand(alert.id)}
                  className="p-5 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4">
                    {/* Symbol indicator */}
                    <div className="flex-shrink-0">
                      {severityIcon}
                    </div>
                    
                    <div>
                      {/* Badge and timestamp row */}
                      <div className="flex flex-wrap items-center gap-2 mb-1.55">
                        <span className={`text-[9px] font-mono tracking-widest font-black px-2 py-0.5 rounded-none uppercase ${labelTag}`}>
                          {alert.severity === 'GOOD' ? 'Service Restored' : alert.severity + ' ALERT'}
                        </span>
                        
                        {/* Affected routes mapping badges */}
                        {alert.routes.map(rt => (
                          <span key={rt} className="bg-black text-[#FFD600] font-mono font-black border border-[#FFD600]/25 text-[10px] px-1.5 py-0.2 rounded-none">
                            ROUTE {rt}
                          </span>
                        ))}
                        
                        <span className="text-[10px] text-gray-500 font-mono font-semibold ml-2">
                          Updated: {alert.lastUpdated}
                        </span>
                      </div>

                      {/* Disruption headline */}
                      <h3 className="font-display text-lg tracking-wider text-white uppercase sm:text-xl font-black">
                        {alert.title}
                      </h3>
                    </div>
                  </div>

                  {/* Expand indicators */}
                  <div className="text-gray-500">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>

                {/* Collapsible details pane */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-5 pt-0 border-t border-white/[0.04] text-xs sm:text-sm text-gray-300 space-y-4 font-body">
                        <p className="leading-relaxed">
                          {alert.description}
                        </p>
                        
                        {/* List of stops bypassed/affected */}
                        <div className="bg-black/25 rounded-none p-3.5 border border-white/5">
                          <span className="font-black text-gray-400 text-[11px] uppercase tracking-wider font-mono block mb-2">
                            Affected Stops & Stations:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {alert.affectedStops.map(stop => (
                              <span key={stop} className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-none text-xs text-white font-bold font-mono">
                                {stop}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Subscribe to Alerts (Conversion bottom block) */}
      <section className="bg-[#1A1A2E]/55 border border-white/5 rounded-none p-6 sm:p-10 max-w-4xl shadow-2xl relative overflow-hidden shadow-[6px_6px_0px_#111111]">
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-12 lg:col-span-5 space-y-2">
            <div className="w-10 h-10 rounded-none bg-[#FFD600]/10 border border-[#FFD600]/25 flex items-center justify-center text-[#FFD600] mb-3">
              <Bell className="w-5 h-5 animate-bounce" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wider leading-none font-black">
              Subscribe to <br />Route disruption bulletins
            </h2>
            <p className="font-body text-gray-400 text-xs sm:text-sm leading-relaxed pt-2 font-medium">
              Receive automated warnings about detours, severe delays, or platform changes for your preferred route directly by SMS or Email. Free.
            </p>
          </div>

          <div className="md:col-span-12 lg:col-span-7">
            {subSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-900/30 border border-emerald-500/30 text-emerald-300 p-6 rounded-none flex items-center gap-3 text-sm"
              >
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <div>
                  <h4 className="font-black uppercase text-white tracking-wide">Subscription Active!</h4>
                  <p className="text-xs text-emerald-400/80 mt-1">
                    System registered alerts subscription for <strong>{subEmail}</strong> targeting <strong>Line {subRoute}</strong>. Keep an eye on your inbox.
                  </p>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest font-black font-mono mb-2">
                      Alert Email Address
                    </label>
                    <input
                      id="subscribe-email-field"
                      type="email"
                      required
                      placeholder="commuter@example.com"
                      value={subEmail}
                      onChange={(e) => setSubEmail(e.target.value)}
                      className="w-full bg-[#0D0D0D] border border-white/15 rounded-none px-4 py-3 text-xs text-white outline-none focus:border-[#FFD600] transition-colors font-medium"
                    />
                  </div>

                  {/* Preferred line */}
                  <div>
                    <label className="block text-[10px] text-gray-400 uppercase tracking-widest font-black font-mono mb-2">
                      Preferred Transit Line
                    </label>
                    <select
                      id="subscribe-route-dropdown"
                      value={subRoute}
                      onChange={(e) => setSubRoute(e.target.value)}
                      className="w-full bg-[#0D0D0D] border border-white/15 rounded-none px-4 py-3 text-xs text-white outline-none focus:border-[#FFD600] transition-colors cursor-pointer font-bold"
                    >
                      <option value="42">Route 42 — City Express</option>
                      <option value="7X">Route 7X — Airport Shuttle</option>
                      <option value="101">Route 101 — Westside Commuter</option>
                      <option value="88">Route 88 — University Link</option>
                      <option value="12">Route 12 — Coast Line</option>
                      <option value="24A">Route 24A — Business Loop</option>
                      <option value="D1">Route D1 — Metro Connector</option>
                      <option value="99">Route 99 — Night Rider</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="submit-subscribe-alerts"
                    type="submit"
                    className="w-full bg-[#FFD600] hover:bg-yellow-400 text-black font-body font-black text-xs uppercase tracking-widest py-4.5 rounded-none shadow-[3px_3px_0px_#111111] hover:shadow-[1px_1px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Notify Me
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </section>

    </div>
  );
}
