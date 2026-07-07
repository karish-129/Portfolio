/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, Cpu, CheckCircle2, Shield, Code, ListOrdered, Award, Terminal } from "lucide-react";
import { AgentNode, AgentWorkflowLog } from "../types";

const MISSIONS = [
  {
    id: "vuln_scan",
    name: "Deploy Vulnerability Scanner ONNX",
    description: "Scan the HTTP packets of standard systems for SQLi payloads and map threat vectors.",
    steps: [
      { agent: "coordinator", log: "Task received: Initialize Neuro Wall scanning routines.", duration: 1500 },
      { agent: "planner", log: "Decomposing scanning target into vulnerability matrices & payload hooks.", duration: 2000 },
      { agent: "coder", log: "Synthesizing main.py with HTTP traffic ingestion and ONNX inference layer.", duration: 2500 },
      { agent: "security", log: "Analyzing generated scripts. Verifying buffer boundaries. No memory leaks.", duration: 2000 },
      { agent: "evaluator", log: "Executing test suite. Binary compiled. Payload detected accurately.", duration: 1500 }
    ]
  },
  {
    id: "voice_exec",
    name: "Compile Voice Assistant Binary",
    description: "Build a standalone executable of the automated voice assistant with custom wake-word triggers.",
    steps: [
      { agent: "coordinator", log: "Initializing Voice-Activated Assistant builder.", duration: 1500 },
      { agent: "planner", log: "Formulating audio sample rates and wake-word FFT window functions.", duration: 2000 },
      { agent: "coder", log: "Drafting audio capture loops and wake-word trigger threads.", duration: 2500 },
      { agent: "security", log: "Validating microphone sandbox permissions and thread isolation.", duration: 2000 },
      { agent: "evaluator", log: "Assembling PyInstaller bundler routines. Standalone binary compiled successfully.", duration: 1500 }
    ]
  },
  {
    id: "mitre_aud",
    name: "Audit MITRE Defense Matrix",
    description: "Map anomalous HTTP logs to specified MITRE techniques and verify containment procedures.",
    steps: [
      { agent: "coordinator", log: "Task dispatched: Cross-reference threat telemetry with MITRE matrix.", duration: 1500 },
      { agent: "planner", log: "Parsing HTTP payload telemetry data and extracting malicious payload signifiers.", duration: 2000 },
      { agent: "coder", log: "Writing automated mapping script matching threat indicators to MITRE techniques.", duration: 2000 },
      { agent: "security", log: "Flagging technique matches: T1071 (C2 Channel) and T1190 (Exploit Public-Facing App).", duration: 2500 },
      { agent: "evaluator", log: "Integrity checks completed. containment protocols verified and logged.", duration: 1500 }
    ]
  }
];

export default function AgentArcSim() {
  const [selectedMissionIdx, setSelectedMissionIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStepIdx, setCurrentStepIdx] = useState(-1);
  const [logs, setLogs] = useState<AgentWorkflowLog[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  // Nodes positioned in space
  const [nodes, setNodes] = useState<AgentNode[]>([
    { id: "coordinator", name: "Coordinator", type: "coordinator", status: "idle", progress: 0, message: "Listening for workflow requests", x: 250, y: 70 },
    { id: "planner", name: "Planner", type: "planner", status: "idle", progress: 0, message: "Awaiting task decomposition", x: 130, y: 190 },
    { id: "coder", name: "Synthesizer Coder", type: "coder", status: "idle", progress: 0, message: "Awaiting logical planner nodes", x: 130, y: 350 },
    { id: "security", name: "Security Auditor", type: "security", status: "idle", progress: 0, message: "Awaiting code payload", x: 370, y: 350 },
    { id: "evaluator", name: "Evaluator Engine", type: "evaluator", status: "idle", progress: 0, message: "Awaiting deployment parameters", x: 370, y: 190 }
  ]);

  // Scroll to bottom of terminal when logs update
  useEffect(() => {
    if (logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const addLog = (message: string, agentName: string, type: 'info' | 'success' | 'warn' | 'error' = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, { id: Math.random().toString(), timestamp, agentName, message, type }]);
  };

  const resetPipeline = () => {
    setIsRunning(false);
    setCurrentStepIdx(-1);
    setLogs([]);
    setNodes((prev) =>
      prev.map((node) => ({
        ...node,
        status: "idle",
        progress: 0,
        message: node.id === "coordinator" ? "Ready for process instruction" : "Awaiting activation"
      }))
    );
  };

  const startPipeline = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    
    const mission = MISSIONS[selectedMissionIdx];
    addLog(`INITIALIZING PIPELINE: ${mission.name}`, "System", "success");

    // Clear nodes back to idle
    setNodes((prev) =>
      prev.map((node) => ({
        ...node,
        status: "idle",
        progress: 0,
        message: "Pipeline booting up..."
      }))
    );

    // Sequence through steps
    for (let i = 0; i < mission.steps.length; i++) {
      setCurrentStepIdx(i);
      const step = mission.steps[i];
      const activeNodeId = step.agent;

      // Update node statuses
      setNodes((prev) =>
        prev.map((node) => {
          if (node.id === activeNodeId) {
            return {
              ...node,
              status: "active",
              progress: 50,
              message: "Processing data frames..."
            };
          } else if (node.status === "active") {
            return {
              ...node,
              status: "completed",
              progress: 100,
              message: "Task completed successfully"
            };
          }
          return node;
        })
      );

      addLog(step.log, nodes.find(n => n.id === activeNodeId)?.name || "Agent", "info");
      
      // Hold active state
      await new Promise((resolve) => setTimeout(resolve, step.duration));

      // Mark completed
      setNodes((prev) =>
        prev.map((node) => {
          if (node.id === activeNodeId) {
            return {
              ...node,
              status: "completed",
              progress: 100,
              message: "Step completed"
            };
          }
          return node;
        })
      );
    }

    addLog("PIPELINE COMPLETED SUCCESSFULLY. ALL COGNITIVE NODES STANDING BY.", "System", "success");
    setIsRunning(false);
    setCurrentStepIdx(-1);
  };

  const getAgentIcon = (type: string) => {
    switch (type) {
      case "coordinator": return <Cpu className="w-5 h-5 text-cyan-400" />;
      case "planner": return <ListOrdered className="w-5 h-5 text-cyan-400" />;
      case "coder": return <Code className="w-5 h-5 text-cyan-400" />;
      case "security": return <Shield className="w-5 h-5 text-cyan-400" />;
      case "evaluator": return <Award className="w-5 h-5 text-cyan-400" />;
      default: return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="agent-arc-root">
      {/* Sidebar: Mission Selection & Controls */}
      <div className="xl:col-span-4 flex flex-col gap-5" id="agent-arc-controls">
        <div className="p-5 bg-slate-950/70 border border-cyan-500/15 rounded-lg relative overflow-hidden clip-hex-sm">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none" />
          <h3 className="font-display font-bold text-white text-lg mb-2 flex items-center gap-2">
            <Cpu className="text-cyan-400 w-5 h-5" />
            Agent Arc Orchestrator
          </h3>
          <p className="text-xs text-slate-400 mb-5 leading-relaxed">
            Configure and launch autonomous multi-agent missions. Watch the system orchestrate logic sequences and synthesize security-audited code in real-time.
          </p>

          <div className="space-y-3 mb-6">
            <span className="font-mono text-[10px] text-cyan-400 font-semibold tracking-wider block">// ACTIVE MISSION SCHEMAS</span>
            {MISSIONS.map((m, idx) => (
              <button
                key={m.id}
                onClick={() => { if (!isRunning) setSelectedMissionIdx(idx); }}
                disabled={isRunning}
                className={`w-full text-left p-3.5 rounded border transition-all ${
                  selectedMissionIdx === idx
                    ? "bg-cyan-500/10 border-cyan-500/40 text-white"
                    : "bg-slate-900/40 border-slate-800 hover:border-cyan-500/25 text-slate-400 hover:text-slate-200"
                } disabled:opacity-50`}
              >
                <div className="font-semibold text-sm mb-1 flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${selectedMissionIdx === idx ? 'bg-cyan-400' : 'bg-slate-600'}`} />
                  {m.name}
                </div>
                <p className="text-[11px] text-slate-400 leading-normal line-clamp-2">{m.description}</p>
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={startPipeline}
              disabled={isRunning}
              className="flex-1 py-2.5 px-4 bg-cyan-500/25 border border-cyan-500/50 hover:bg-cyan-500/45 text-cyan-300 rounded font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-cyan-300/20" />
              LAUNCH PIPELINE
            </button>
            <button
              onClick={resetPipeline}
              disabled={isRunning && currentStepIdx === -1}
              className="py-2.5 px-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 rounded flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
              title="Reset System"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Metrics Gauge */}
        <div className="p-5 bg-slate-950/50 border border-slate-900 rounded-lg">
          <h4 className="font-mono text-xs text-slate-400 mb-3 flex items-center justify-between">
            <span>SYSTEM_TELEMETRY</span>
            <span className="text-cyan-400 animate-pulse font-bold">STATUS_ACTIVE</span>
          </h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-900/40 p-3 rounded border border-slate-800/80">
              <div className="text-[10px] font-mono text-slate-500">// TOTAL_NODES</div>
              <div className="text-xl font-bold font-mono text-white mt-1">5 / 5</div>
            </div>
            <div className="bg-slate-900/40 p-3 rounded border border-slate-800/80">
              <div className="text-[10px] font-mono text-slate-500">// ISOLATION</div>
              <div className="text-xl font-bold font-mono text-cyan-400 mt-1">SECURE</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Panel: Interactive Network & Real-Time Log */}
      <div className="xl:col-span-8 flex flex-col gap-6" id="agent-arc-viewport">
        {/* SVG Network Visualizer */}
        <div className="bg-slate-950/70 border border-cyan-500/15 rounded-lg p-4 relative overflow-hidden" id="network-visualizer">
          {/* Subtle grid background */}
          <div className="absolute inset-0 cyber-grid-dense pointer-events-none opacity-30" />
          
          <div className="absolute top-3 left-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
            <span className="font-mono text-[10px] text-cyan-400 font-semibold tracking-wider uppercase">LIVESTREAM COGNITIVE NETWORK ARCHITECTURE</span>
          </div>

          <div className="w-full h-[400px] flex items-center justify-center relative">
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 450">
              {/* Connecting Lines */}
              <defs>
                <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Draw network mesh paths */}
              {/* Coordinator -> Planner */}
              <line x1="250" y1="90" x2="130" y2="190" stroke="url(#cyanGradient)" strokeWidth="1.5" />
              {/* Coordinator -> Evaluator */}
              <line x1="250" y1="90" x2="370" y2="190" stroke="url(#cyanGradient)" strokeWidth="1.5" />
              {/* Planner -> Coder */}
              <line x1="130" y1="210" x2="130" y2="330" stroke="url(#cyanGradient)" strokeWidth="1.5" />
              {/* Coder -> Security */}
              <line x1="150" y1="350" x2="350" y2="350" stroke="url(#cyanGradient)" strokeWidth="1.5" />
              {/* Security -> Evaluator */}
              <line x1="370" y1="330" x2="370" y2="210" stroke="url(#cyanGradient)" strokeWidth="1.5" />
              {/* Evaluator -> Coordinator */}
              <line x1="370" y1="190" x2="250" y2="90" stroke="url(#cyanGradient)" strokeWidth="1.5" />

              {/* Data Packets Animation along paths */}
              {isRunning && currentStepIdx === 0 && (
                <motion.circle
                  cx={130} cy={190} r="4" fill="#06b6d4" filter="url(#glow)"
                  animate={{ cx: [250, 130], cy: [90, 190] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                />
              )}
              {isRunning && currentStepIdx === 1 && (
                <motion.circle
                  cx={130} cy={350} r="4" fill="#06b6d4" filter="url(#glow)"
                  animate={{ cx: [130, 130], cy: [210, 350] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                />
              )}
              {isRunning && currentStepIdx === 2 && (
                <motion.circle
                  cx={370} cy={350} r="4" fill="#8b5cf6" filter="url(#glow)"
                  animate={{ cx: [130, 370], cy: [350, 350] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                />
              )}
              {isRunning && currentStepIdx === 3 && (
                <motion.circle
                  cx={370} cy={190} r="4" fill="#8b5cf6" filter="url(#glow)"
                  animate={{ cx: [370, 370], cy: [330, 190] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                />
              )}
              {isRunning && currentStepIdx === 4 && (
                <motion.circle
                  cx={250} cy={90} r="4" fill="#06b6d4" filter="url(#glow)"
                  animate={{ cx: [370, 250], cy: [190, 90] }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                />
              )}
            </svg>

            {/* Render Nodes as absolute HTML elements with motion */}
            {nodes.map((node) => {
              const isActive = isRunning && nodes[currentStepIdx]?.id === node.id;
              const isCompleted = node.status === "completed";

              return (
                <motion.div
                  key={node.id}
                  className={`absolute p-3 w-40 bg-slate-950 border rounded-lg flex flex-col items-center justify-center text-center transition-all ${
                    isActive
                      ? "border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] bg-slate-900/90 z-20"
                      : isCompleted
                      ? "border-violet-500/40 bg-slate-950/80"
                      : "border-slate-800 bg-slate-950/60 text-slate-500"
                  }`}
                  style={{ left: `${node.x - 80}px`, top: `${node.y - 45}px` }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className={`p-1.5 rounded-full mb-1 bg-slate-900 border ${isActive ? 'border-cyan-400' : 'border-slate-800'}`}>
                    {getAgentIcon(node.type)}
                  </div>
                  <div className={`text-xs font-semibold ${isActive ? 'text-cyan-400' : isCompleted ? 'text-violet-300' : 'text-slate-400'}`}>
                    {node.name}
                  </div>
                  <div className="text-[9px] font-mono text-slate-500 mt-1 truncate w-full px-1">
                    {node.message}
                  </div>
                  {/* Miniature progress bar */}
                  <div className="w-full bg-slate-900 h-1 rounded overflow-hidden mt-1.5 border border-slate-800">
                    <div
                      className={`h-full transition-all duration-300 ${isActive ? 'bg-cyan-500' : isCompleted ? 'bg-violet-500' : 'bg-slate-700'}`}
                      style={{ width: `${node.progress}%` }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Real-time System Log Console */}
        <div className="bg-slate-950 border border-slate-900 rounded-lg flex-1 flex flex-col overflow-hidden h-[240px]" id="agent-console">
          <div className="bg-slate-900/80 px-4 py-2 border-b border-slate-900 flex justify-between items-center">
            <span className="font-mono text-xs text-slate-400 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              PROCESS_CONSOLE_LOG
            </span>
            <span className="font-mono text-[10px] text-slate-500">SYSTEM: ACTIVE</span>
          </div>

          <div className="p-4 flex-1 overflow-y-auto font-mono text-xs space-y-1.5 scrollbar">
            {logs.length === 0 ? (
              <div className="text-slate-600 text-center py-10 italic">
                Awaiting mission ignition. Trigger pipeline to observe neural transactions...
              </div>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex gap-2.5 items-start leading-relaxed">
                  <span className="text-slate-500 font-mono text-[10px] shrink-0">[{log.timestamp}]</span>
                  <span className={`font-semibold shrink-0 ${
                    log.agentName === "System"
                      ? "text-emerald-400"
                      : log.agentName === "Coordinator"
                      ? "text-cyan-400"
                      : "text-violet-400"
                  }`}>
                    [{log.agentName}]:
                  </span>
                  <span className={log.type === "success" ? "text-emerald-300 font-semibold" : "text-slate-300"}>
                    {log.message}
                  </span>
                </div>
              ))
            )}
            <div ref={logEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
}
