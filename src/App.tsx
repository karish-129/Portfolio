/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, Cpu, Shield, Mic, MessageSquare, Grid, 
  Terminal, ShieldCheck, RefreshCw, Power, Radio, Server
} from "lucide-react";

import Dossier from "./components/Dossier";
import AgentArcSim from "./components/AgentArcSim";
import NeuroWallSim from "./components/NeuroWallSim";
import VoiceAssistantSim from "./components/VoiceAssistantSim";
import { SubsystemType } from "./types";

export default function App() {
  const [bootCompleted, setBootCompleted] = useState(false);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [bootProgress, setBootProgress] = useState(0);
  
  const [activeTab, setActiveTab] = useState<SubsystemType>("DOSSIER");
  const [currentTime, setCurrentTime] = useState("");
  const [latency, setLatency] = useState(6);

  // Live clock trigger
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace("GMT", "UTC"));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulating small network latency fluctuations
  useEffect(() => {
    if (bootCompleted) {
      const interval = setInterval(() => {
        setLatency((prev) => {
          const delta = Math.random() > 0.5 ? 1 : -1;
          const next = prev + delta;
          return next < 3 ? 3 : next > 12 ? 12 : next;
        });
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [bootCompleted]);

  // Boot sequence simulation
  useEffect(() => {
    const sequence = [
      { log: "INITIALIZING NEURAL DOSSIER COMPILATION ENGINE...", delay: 200 },
      { log: "MOUNTING CORE CRYPTOGRAPHIC CERTIFICATES...", delay: 500 },
      { log: "SHA-256 SIGNATURE: ACCREDITED // DIRECTIVE_SECURE", delay: 900 },
      { log: "SECURING NODE GATEWAY: COIMBATORE, INDIA [NODE_42.1]", delay: 1300 },
      { log: "COMPILING RELEVANT SYSTEM INTELLIGENCE MATRICES...", delay: 1700 },
      { log: "COGNITIVE SUB-ROUTINES (AGENT ARC // NEURO WALL) LOADED.", delay: 2100 },
      { log: "ESTABLISHING SERVER-SIDE GENAI GROUNDING PIPELINES...", delay: 2500 },
      { log: "DECRYPTING KARISH K S ARCHIVAL HISTORY CODES...", delay: 2900 },
      { log: "SESSION LINK INTEGRITY: 100% NOMINAL.", delay: 3300 },
      { log: "COMPILATION DEPLOYED. LAUNCHING SECURE CONSOLE HUD...", delay: 3600 }
    ];

    sequence.forEach((step, idx) => {
      setTimeout(() => {
        setBootLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${step.log}`]);
        setBootProgress(((idx + 1) / sequence.length) * 100);
        if (idx === sequence.length - 1) {
          setTimeout(() => setBootCompleted(true), 600);
        }
      }, step.delay);
    });
  }, []);

  // Main system navigation elements
  const NAV_ITEMS = [
    { id: "DOSSIER" as const, label: "Dossier Profile", icon: <User className="w-4 h-4" />, desc: "Historical summary & CV log" },
    { id: "AGENT_ARC" as const, label: "Agent Arc Sim", icon: <Cpu className="w-4 h-4" />, desc: "Autonomous agent workflows" },
    { id: "NEURO_WALL" as const, label: "Neuro Wall Sim", icon: <Shield className="w-4 h-4" />, desc: "AI firewall anomalies parser" },
    { id: "VOICE_ASSISTANT" as const, label: "Voice Assistant", icon: <Mic className="w-4 h-4" />, desc: "Wake-word audio analysis" }
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30 selection:text-cyan-200 border-[12px] border-[#111] flex flex-col" id="app-root">
      {/* Scanline CRT overlay */}
      <div className="absolute inset-0 scanlines pointer-events-none z-50 opacity-10" />
      
      {/* Dynamic scan line bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/10 scanline-bar pointer-events-none z-40" />

      {/* Ambient Grid Background */}
      <div className="absolute inset-0 cyber-grid pointer-events-none opacity-30" />

      <AnimatePresence mode="wait">
        {!bootCompleted ? (
          /* Boot Loader screen */
          <motion.div
            key="boot-screen"
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#050505] z-50 flex flex-col justify-between p-8 md:p-16 select-none"
            id="boot-panel"
          >
            <div className="cyber-grid absolute inset-0 opacity-20 pointer-events-none" />
            
            {/* Top decorative metrics */}
            <div className="flex justify-between font-mono text-xs text-slate-500 relative z-10">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-ping" />
                SYSTEM_STATUS: COMPILING
              </span>
              <span>VER_COGNITIVE: v3.1.25</span>
            </div>

            {/* Mid Loader terminal */}
            <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col justify-center relative z-10">
              <div className="mb-8 text-center md:text-left">
                <span className="font-mono text-[#00F0FF] font-bold tracking-widest text-[10px] uppercase block mb-1.5">// SYSTEM INITIATION PROTOCOLS</span>
                <h2 className="text-4xl md:text-6xl font-display font-black text-white tracking-tight leading-none mb-2">
                  Karish K S Neural Engine
                </h2>
                <p className="text-sm font-mono text-slate-400">
                  AI Generalist Dossier & Autonomous Orchestrator System
                </p>
              </div>

              {/* Console log outputs */}
              <div className="bg-white/5 border border-white/10 rounded p-5 h-64 overflow-y-auto font-mono text-[10px] text-slate-400 space-y-1 scrollbar mb-6">
                {bootLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-[#00F0FF] font-semibold shrink-0">►</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>

              {/* Loading progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-xs text-slate-400">
                  <span>DEPLOYING SECURE COGNITIVE LINK...</span>
                  <span className="text-[#00F0FF] font-bold">{Math.floor(bootProgress)}%</span>
                </div>
                <div className="w-full bg-slate-900/60 h-1.5 rounded overflow-hidden border border-white/10">
                  <motion.div 
                    className="h-full bg-[#00F0FF] shadow-[0_0_10px_#00F0FF]"
                    style={{ width: `${bootProgress}%` }}
                    transition={{ ease: "easeInOut" }}
                  />
                </div>
              </div>
            </div>

            {/* Boot Footer */}
            <div className="text-center font-mono text-[10px] text-slate-600 relative z-10">
              BUILD SECURITY METRIC ACCREDITED BY BILLION-DOLLAR COGNITIVE RESEARCH TEAM // © 2026
            </div>
          </motion.div>
        ) : (
          /* Main Interactive Console HUD Dashboard */
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col flex-1 relative z-10"
            id="dashboard-container"
          >
            {/* HUD System Header */}
            <header className="border-b border-white/10 bg-[#050505] px-6 py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
              <div className="flex flex-col">
                <div className="text-[0.65rem] tracking-[0.4em] uppercase opacity-40 font-mono mb-1">System.Architect / 2024-2028</div>
                <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tighter uppercase mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
                  Karish K S
                </h1>
                <div className="flex flex-wrap gap-4 items-center">
                  <span className="bg-white text-black px-2.5 py-0.5 text-[0.7rem] font-black uppercase tracking-widest">
                    AI Generalist
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-widest opacity-60 font-mono">
                    Coimbatore, India
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-widest text-[#00F0FF] font-mono">
                    // AGENT_ORCHESTRATION_ACTIVE
                  </span>
                </div>
              </div>

              {/* Status and Diagnostics */}
              <div className="text-left md:text-right font-mono text-[0.65rem] opacity-40 leading-relaxed space-y-1 bg-white/5 md:bg-transparent p-3 md:p-0 rounded border border-white/5 md:border-none w-full md:w-auto">
                <div>[LOC: 11.0168° N, 76.9558° E]</div>
                <div>[NODE: ACTIVE_COIMBATORE_GATEWAY]</div>
                <div>[SEC_LEVEL: MITRE_ATT&CK_V_14]</div>
                <div className="text-[#00F0FF] font-semibold">[LATENCY: {latency}ms // UTC: {currentTime}]</div>
              </div>
            </header>

            {/* Dashboard Content split pane */}
            <div className="flex-1 flex flex-col lg:flex-row border-t border-white/5" id="dashboard-split-pane">
              {/* Left sidebar Navigation panel */}
              <aside className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r border-white/10 bg-black/40 p-5 flex flex-col justify-between gap-6" id="dashboard-sidebar">
                <div className="space-y-4">
                  <span className="font-mono text-[10px] text-[#00F0FF] font-semibold tracking-wider block">// HUD_ROUTING_INDEX</span>
                  
                  <nav className="space-y-1.5">
                    {NAV_ITEMS.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`w-full text-left p-3 rounded transition-all relative flex items-start gap-3 border cursor-pointer group ${
                            isActive
                              ? "bg-[#00F0FF] border-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.25)] font-bold"
                              : "bg-white/5 border-white/5 hover:border-white/20 text-white/60 hover:text-white"
                          }`}
                        >
                          <div className={`p-1.5 rounded border transition-all shrink-0 ${isActive ? 'bg-black/10 border-black/20 text-black' : 'bg-slate-900 border-white/5 text-slate-400 group-hover:text-slate-300'}`}>
                            {item.icon}
                          </div>

                          <div>
                            <div className="text-xs font-black uppercase tracking-tight">
                              {item.label}
                            </div>
                            <p className={`text-[10px] mt-0.5 font-light leading-snug ${isActive ? 'text-black/80' : 'text-slate-500'}`}>{item.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Developer integrity certificate display */}
                <div className="bg-white/5 border border-white/10 p-4 rounded-lg relative overflow-hidden" id="dossier-credentials">
                  <div className="flex items-center gap-2 mb-2 font-mono text-[9px] text-[#00F0FF] font-semibold tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    // DEPLOY_INTEGRITY
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 leading-relaxed font-light">
                    Node Owner: <strong className="text-white">Karish K S</strong><br />
                    Specialization: <span className="text-[#00F0FF]">AI Generalist</span><br />
                    Symposium: <span className="text-cyber-orange">TEXPERIA 2026</span><br />
                    Core Platform: <span className="text-cyber-violet">SECURE_ONNX</span>
                  </div>
                </div>
              </aside>

              {/* Main view pane */}
              <main className="flex-1 p-6 md:p-8 overflow-y-auto relative bg-[#050505]" id="dashboard-main-view">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="max-w-7xl mx-auto w-full h-full"
                  >
                    {activeTab === "DOSSIER" && <Dossier />}
                    {activeTab === "AGENT_ARC" && <AgentArcSim />}
                    {activeTab === "NEURO_WALL" && <NeuroWallSim />}
                    {activeTab === "VOICE_ASSISTANT" && <VoiceAssistantSim />}
                  </motion.div>
                </AnimatePresence>
              </main>
            </div>

            {/* Outer console footer */}
            <footer className="border-t border-white/10 bg-black/60 px-6 py-3 flex justify-between items-center text-slate-600 font-mono text-[9px]">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping" />
                COGNITIVE NETWORK FEED: ONLINE
              </span>
              <span>SECURE COMPLIANT CONSOLE GATEWAY // PREV_CERT: SHIELDED_TRUE</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
