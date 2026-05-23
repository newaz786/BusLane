import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map, Eye, Info, HelpCircle, CornerDownRight, Check, Heart, ShieldAlert, ArrowRight } from 'lucide-react';
import { MAP_ROUTES } from '../mockData';
import { MapRoute, RouteStop } from '../types';

export default function MapView() {
  const [activeRouteId, setActiveRouteId] = useState('42');
  const [selectedCircle, setSelectedCircle] = useState<RouteStop | null>(
    MAP_ROUTES[0].stops[0]
  );

  const activeRoute = MAP_ROUTES.find(r => r.id === activeRouteId) || MAP_ROUTES[0];

  // Helper to trigger random departures for a stop
  const getMockDeparturesForStop = (stopName: string) => {
    // Return custom mock times calibrated for the selected stop
    return [
      { time: 'In 3 Mins', dest: 'City Centre', route: activeRoute.badge },
      { time: 'In 14 Mins', dest: 'Airport Terminal 2', route: activeRoute.badge },
      { time: 'In 25 Mins', dest: 'Metro Depot', route: '88' }
    ];
  };

  const handleStopClick = (stop: RouteStop) => {
    setSelectedCircle(stop);
  };

  return (
    <div id="map-view" className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col h-full">
      
      {/* View Header */}
      <div className="mb-10 border-b border-white/5 pb-6 text-center md:text-left">
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase tracking-tighter flex items-center justify-center md:justify-start gap-3 font-black">
          Interactive <span className="text-[#FFD600]">Schematic Routes</span>
        </h1>
        <p className="font-body text-[#AAAAAA] mt-2 max-w-2xl text-xs sm:text-sm font-medium">
          Click any transit stop on the simplified metro diagrams below to check immediate terminal predictions and stop properties.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Sidebar (300px desktop / collapses on mobile) */}
        <div className="lg:col-span-4 bg-[#111111] border border-white/5 rounded-none p-5 overflow-hidden shadow-[4px_4px_0px_#111111]">
          <span className="text-gray-500 font-mono text-[10px] uppercase font-bold tracking-wider block mb-4">
            Select Live Corridor Line (8 routes available)
          </span>

          <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
            {MAP_ROUTES.map((route) => (
              <button
                id={`sidebar-route-btn-${route.id}`}
                key={route.id}
                onClick={() => {
                  setActiveRouteId(route.id);
                  setSelectedCircle(route.stops[0]); // Reset selected stop to first stop of route
                }}
                className={`w-full text-left p-4 rounded-none flex items-center justify-between border-l-4 transition-all duration-300 ${
                  activeRouteId === route.id
                    ? 'bg-[#1A1A2E] text-white'
                    : 'bg-[#0D0D0D]/40 text-gray-400 hover:text-white hover:bg-[#1A1A2E]/20'
                }`}
                style={{ 
                  borderLeftColor: activeRouteId === route.id ? route.color : 'transparent' 
                }}
              >
                <div className="flex items-center gap-3">
                  <span 
                    className="w-8 h-8 rounded-none flex items-center justify-center text-black font-display font-black text-xs shadow-md"
                    style={{ backgroundColor: route.color }}
                  >
                    {route.badge}
                  </span>
                  <div>
                    <h3 className="font-display font-black text-lg leading-tight uppercase tracking-widest">
                      {route.name}
                    </h3>
                    <p className="text-[10px] text-gray-500 font-mono font-semibold">
                      {route.frequency}
                    </p>
                  </div>
                </div>
                
                {activeRouteId === route.id && (
                  <Check className="w-4 h-4 text-[#FFD600]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Main interactive SVG map layout */}
        <div className="lg:col-span-8 space-y-6">
          
          <div className="bg-[#0A0A0A] border border-white/5 rounded-none p-6 relative overflow-hidden shadow-2xl min-h-[400px] shadow-[6px_6px_0px_#111111]">
            {/* Background alignment Grid overlay */}
            <div className="absolute inset-0 z-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:30px_30px]" />
            
            <div className="absolute top-4 left-4 bg-[#111111] border border-white/10 py-1.5 px-3.5 rounded-none text-[10px] text-[#FFD600] uppercase font-mono z-10 flex items-center gap-2 font-bold tracking-wider">
              <span className="w-2 h-2 rounded-none" style={{ backgroundColor: activeRoute.color }} />
              Active Line: {activeRoute.name}
            </div>

            {/* SVG Canvas Area */}
            <div className="relative z-10 overflow-x-auto overflow-y-hidden pb-4 pt-10">
              <svg 
                viewBox="0 0 820 420" 
                className="w-full min-w-[720px] h-[360px] select-none"
              >
                {/* Background path line for inactive routes in faint color */}
                {MAP_ROUTES.filter(r => r.id !== activeRouteId).map((othRoute) => {
                  // Connect coordinate points
                  let pathPoints = '';
                  othRoute.stops.forEach((st, idx) => {
                    pathPoints += `${idx === 0 ? 'M' : 'L'} ${st.x} ${st.y} `;
                  });
                  return (
                    <path
                      key={othRoute.id}
                      d={pathPoints}
                      fill="none"
                      stroke="#222222"
                      strokeWidth="2"
                      strokeDasharray="4 6"
                      className="opacity-40"
                    />
                  );
                })}

                {/* Main Selected active route line connection */}
                {(() => {
                  let pathPoints = '';
                  activeRoute.stops.forEach((st, idx) => {
                    pathPoints += `${idx === 0 ? 'M' : 'L'} ${st.x} ${st.y} `;
                  });
                  return (
                    <motion.path
                      initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.5, ease: 'easeInOut' }}
                      d={pathPoints}
                      fill="none"
                      stroke={activeRoute.color}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                })()}

                {/* Text Labels and interactive stop points */}
                {activeRoute.stops.map((stop, i) => {
                  const isStopSelected = selectedCircle?.name === stop.name;
                  
                  return (
                    <g 
                      key={i} 
                      className="cursor-pointer group"
                      onClick={() => handleStopClick(stop)}
                    >
                      {/* Interactive ring shadow for hovered stops */}
                      <circle
                        cx={stop.x}
                        cy={stop.y}
                        r="20"
                        fill="transparent"
                        className="group-hover:fill-white/[0.03] transition-colors"
                      />

                      {/* Line stop circle representation */}
                      {stop.isTerminus ? (
                        // Large terminus circle
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r={isStopSelected ? '12' : '10'}
                          fill="#FFD600"
                          stroke="#000000"
                          strokeWidth="3.5"
                          className="transition-all duration-300"
                        />
                      ) : stop.isInterchange ? (
                        // Double ring for interchanges
                        <g>
                          <circle
                            cx={stop.x}
                            cy={stop.y}
                            r={isStopSelected ? '13' : '11'}
                            fill="#FFFFFF"
                            stroke="#000000"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx={stop.x}
                            cy={stop.y}
                            r={isStopSelected ? '7' : '5'}
                            fill="#FFD600"
                          />
                        </g>
                      ) : (
                        // Regular stop circle, color keyed to the path
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r={isStopSelected ? '10' : '7'}
                          fill={isStopSelected ? '#FFFFFF' : '#0D0D0D'}
                          stroke={activeRoute.color}
                          strokeWidth="3.5"
                          className="transition-all duration-300"
                        />
                      )}

                      {/* Pulse circle for the currently highlighted stop */}
                      {isStopSelected && (
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r="18"
                          fill="none"
                          stroke="#FFD600"
                          strokeWidth="1.5"
                          className="animate-ping"
                          style={{ transformOrigin: `${stop.x}px ${stop.y}px` }}
                        />
                      )}

                      {/* Text Label */}
                      <text
                        x={stop.x}
                        y={stop.y - 18}
                        className={`text-[10px] font-bold uppercase transition-all duration-300 font-mono ${
                          isStopSelected ? 'fill-[#FFD600]' : 'fill-gray-400 group-hover:fill-white'
                        }`}
                        textAnchor="middle"
                      >
                        {stop.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            {/* Legend guide inside canvas */}
            <div className="flex flex-wrap gap-4 items-center justify-center p-3.5 border-t border-white/5 text-[10px] text-gray-400 bg-[#070707] rounded-none font-mono mt-4 uppercase font-bold tracking-wider">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-none bg-[#FFD600] border border-black" /> Terminus Bay
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-4 h-4 rounded-none bg-white border-2 border-dashed border-[#FFD600] inline-block" /> Interchange Hub
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-none border border-gray-400 inline-block" /> Regular Stop
              </span>
            </div>

          </div>

          {/* Interactive Pop-up Card displays below when click spot */}
          <AnimatePresence mode="wait">
            {selectedCircle && (
              <motion.div
                id="stop-detail-popup"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#1A1A2E] border border-white/10 rounded-none p-6 shadow-2xl shadow-[6px_6px_0px_#111111]"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                  <div>
                    <span className="text-[#FFD600] text-xs font-mono font-black uppercase tracking-widest block mb-1">
                      SELECTED STATION DIRECTORY
                    </span>
                    <h2 className="font-display text-3xl uppercase tracking-widest text-white font-black">
                      {selectedCircle.name} Stop
                    </h2>
                  </div>
                  
                  {/* Accessibility properties badges info */}
                  <div className="flex flex-wrap gap-2 text-[10px] text-gray-300 font-mono font-black uppercase tracking-wider">
                    <span className="bg-[#FFD600]/10 text-[#FFD600] px-2.5 py-1 rounded-none border border-[#FFD600]/20">
                      ♿ WHEELCHAIR COMPLIANT
                    </span>
                    <span className="bg-[#34D399]/10 text-[#34D399] px-2.5 py-1 rounded-none border border-[#34D399]/20">
                      📶 WI-FI ON PLATFORM
                    </span>
                    <span className="bg-white/5 text-gray-400 px-2.5 py-1 rounded-none border border-white/10">
                      💳 SMART-PASS TOUCH GATE
                    </span>
                  </div>
                </div>

                {/* Details layout grids */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                  
                  {/* Next departures logs */}
                  <div>
                    <h3 className="text-gray-400 text-xs uppercase font-bold tracking-wider font-mono mb-4">
                      Next Live Scheduled Crossings
                    </h3>
                    <div className="space-y-3">
                      {getMockDeparturesForStop(selectedCircle.name).map((dep, idx) => (
                        <div key={idx} className="bg-[#0D0D0D]/60 border border-white/5 p-3 rounded-none flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="bg-black border border-[#FFD600]/20 text-[#FFD600] px-2.5 py-1 rounded-none font-mono font-black text-xs">
                              {dep.route}
                            </span>
                            <span className="text-xs text-white uppercase font-black tracking-wide text-gray-300">
                              to {dep.dest}
                            </span>
                          </div>
                          <span className="text-xs text-[#34D399] font-mono font-black">
                            {dep.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Accessibility & local landmark guidelines */}
                  <div className="space-y-4">
                    <h3 className="text-gray-400 text-xs uppercase font-bold tracking-wider font-mono">
                      Location Guide Details
                    </h3>
                    
                    <div className="bg-[#0D0D0D]/30 border border-white/5 p-4 rounded-none space-y-3 text-xs leading-relaxed text-gray-300">
                      <p className="font-medium">
                        This schematic station is located approximately four minutes walk from landmarks, linking transit zones correctly with nearby central shopping corridors.
                      </p>
                      <div className="pt-2 border-t border-white/[0.05] grid grid-cols-2 gap-4 text-[11px] font-mono text-gray-500">
                        <div>
                          <strong>LOCAL TIMINGS:</strong> Standard intervals apply.
                        </div>
                        <div>
                          <strong>BIKE LOCKERS:</strong> Available in sector C.
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

    </div>
  );
}
