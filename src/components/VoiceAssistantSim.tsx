/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, MicOff, Radio, Settings, Terminal, Play, Cpu, CpuIcon, Check, FileCode } from "lucide-react";

const VOICE_PRESETS = [
  {
    id: "v_neuro",
    command: "Hey Assistant, fetch current logs from Neuro Wall",
    intent: "QUERY_SECURITY_LOGS",
    steps: [
      "Audio Capture: Ingesting 16kHz stream...",
      "FFT Calculation: Processing spectral signal vectors...",
      "Wake Word Match: 'Hey Assistant' confirmed (99.2% accuracy).",
      "Decoder: Decoding Command -> Fetching Neuro Wall logs...",
      "Response: Security metrics nominal. 4 packets analyzed, 0 active anomalies."
    ]
  },
  {
    id: "v_arc",
    command: "Hey Assistant, trigger Agent Arc to run vulnerability checks",
    intent: "TRIGGER_AGENT_ORCHESTRATION",
    steps: [
      "Audio Capture: Ingesting 16kHz stream...",
      "FFT Calculation: Spectral filter matched...",
      "Wake Word Match: 'Hey Assistant' confirmed (98.7% accuracy).",
      "Decoder: Decoding Command -> Initializing Agent Arc orchestrator...",
      "Response: Dispatched Coordinator Agent node. Orchestrator launched."
    ]
  },
  {
    id: "v_compile",
    command: "Hey Assistant, compile main.py to standalone executable",
    intent: "EXEC_SCRIPT_COMPILATION",
    steps: [
      "Audio Capture: Ingesting 16kHz stream...",
      "FFT Calculation: Signal-to-noise ratio: 24dB...",
      "Wake Word Match: 'Hey Assistant' confirmed (99.5% accuracy).",
      "Decoder: Decoding Command -> Initiating executable compilation routine...",
      "Response: Triggering Python compiler. PyInstaller bundling launched. Binary compiled."
    ]
  }
];

export default function VoiceAssistantSim() {
  const [activePresetId, setActivePresetId] = useState("v_neuro");
  const [customCommand, setCustomCommand] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [assistantResponse, setAssistantResponse] = useState("");
  const [fftWaves, setFftWaves] = useState<number[]>([10, 25, 40, 20, 35, 60, 50, 20, 45, 10]);

  // Dynamic wave simulator
  useEffect(() => {
    if (isListening) {
      const interval = setInterval(() => {
        setFftWaves((prev) =>
          prev.map(() => Math.floor(Math.random() * 60) + 10)
        );
      }, 100);
      return () => clearInterval(interval);
    } else {
      setFftWaves([10, 15, 20, 15, 20, 25, 20, 15, 10, 5]);
    }
  }, [isListening]);

  const triggerVoiceCommand = async () => {
    if (isListening) return;
    setIsListening(true);
    setLogs([]);
    setAssistantResponse("");
    setCurrentStep(0);

    let activeSchema = VOICE_PRESETS.find(p => p.id === activePresetId);
    if (activePresetId === "custom") {
      activeSchema = {
        id: "custom",
        command: customCommand || "Hey Assistant, check current status",
        intent: "CUSTOM_USER_QUERY",
        steps: [
          "Audio Capture: Ingesting 16kHz stream...",
          "FFT Calculation: Heuristics pattern analysis...",
          `Wake Word Match: Confirmed 'Hey Assistant' (${(Math.random() * 5 + 94).toFixed(1)}% accuracy).`,
          `Decoder: Decoded -> "${customCommand || 'check status'}"`,
          "Response: Synthesizing output. Mission parameters evaluated. Nodes ready."
        ]
      };
    }

    if (!activeSchema) return;

    // Sequence through processing steps
    for (let i = 0; i < activeSchema.steps.length; i++) {
      setCurrentStep(i);
      setLogs((prev) => [...prev, activeSchema!.steps[i]]);
      
      if (i === activeSchema!.steps.length - 1) {
        // Last step is response
        const responseText = activeSchema!.steps[i].replace("Response: ", "");
        setAssistantResponse(responseText);
      }

      await new Promise(resolve => setTimeout(resolve, 1200));
    }

    setIsListening(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="voice-assistant-root">
      
      {/* Left Column: Wave Core Indicator & Dynamic Waves */}
      <div className="xl:col-span-5 flex flex-col gap-6" id="voice-visualizer">
        <div className="p-5 bg-slate-950/75 border border-cyan-500/15 rounded-lg flex flex-col items-center justify-between text-center min-h-[380px] relative overflow-hidden">
          <div className="absolute inset-0 cyber-grid-dense pointer-events-none opacity-20" />
          
          <div className="w-full flex justify-between items-center text-xs font-mono text-slate-500 mb-4">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              WAKE_TRIGGER: Hey Assistant
            </span>
            <span>FREQ_COGNITIVE: 16.0 KHz</span>
          </div>

          {/* Glowing Aura Core Circle */}
          <div className="relative my-6 flex items-center justify-center">
            {/* Pulsing ring animation */}
            <motion.div
              className="absolute w-44 h-44 rounded-full border border-cyan-500/10"
              animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0.1, 0.6] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-36 h-36 rounded-full border border-cyan-500/20"
              animate={{ scale: [1, 1.15, 1], opacity: [0.8, 0.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />

            <button
              onClick={triggerVoiceCommand}
              disabled={isListening}
              className={`w-28 h-28 rounded-full border flex flex-col items-center justify-center relative z-10 transition-all cursor-pointer ${
                isListening
                  ? "bg-cyan-500/15 border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.4)] animate-pulse"
                  : "bg-slate-900 border-slate-800 hover:border-cyan-500/40 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]"
              }`}
            >
              {isListening ? (
                <Mic className="w-10 h-10 text-cyan-400" />
              ) : (
                <MicOff className="w-10 h-10 text-slate-500" />
              )}
              <span className="text-[10px] font-mono mt-1 text-slate-400 font-semibold">
                {isListening ? "AUDIO_ACTIVE" : "TAP_TO_SPEAK"}
              </span>
            </button>
          </div>

          {/* Floating dynamic wave visualizer */}
          <div className="w-full h-16 flex items-end justify-center gap-1 px-4 mb-2">
            {fftWaves.map((height, idx) => (
              <motion.div
                key={idx}
                className={`w-1.5 rounded-t transition-colors ${
                  isListening ? "bg-cyan-500 shadow-[0_0_5px_#06b6d4]" : "bg-slate-800"
                }`}
                animate={{ height: `${height}px` }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            ))}
          </div>
        </div>

        {/* Binary Compilation pipeline reference */}
        <div className="p-5 bg-slate-950/50 border border-slate-900 rounded-lg">
          <div className="flex items-center gap-2.5 mb-3">
            <FileCode className="text-cyber-orange w-5 h-5" />
            <span className="font-mono text-[10px] text-cyber-orange font-semibold tracking-wider">// PY_COMPILER_LOGS</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            Python scripts of the wake-word engine are compiled directly into standalone executables to streamline multi-platform environments.
          </p>
          <div className="bg-slate-900/40 p-3 rounded border border-slate-800/80 font-mono text-[11px] text-slate-400 space-y-1">
            <div>$ pyinstaller --onefile --windowed voice_assistant.py</div>
            <div className="text-slate-600">4210 INFO: PyInstaller: 6.4.0</div>
            <div className="text-slate-600">4212 INFO: Python: 3.11.4 (conda)</div>
            <div className="text-slate-500 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Compilation completed. standalone binary: /dist/assistant.exe</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Signal Logs Console */}
      <div className="xl:col-span-7 flex flex-col gap-6" id="voice-console">
        <div className="p-5 bg-slate-950/75 border border-slate-900 rounded-lg flex-1 flex flex-col" id="voice-preset-controls">
          <h3 className="font-display font-bold text-white text-lg mb-2">Voice Input Triggers</h3>
          <p className="text-xs text-slate-400 mb-5">Select a voice trigger scenario or type a custom command below to dispatch the voice assistant.</p>

          <div className="space-y-2.5 mb-6">
            {VOICE_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  if (!isListening) {
                    setActivePresetId(p.id);
                    setLogs([]);
                    setAssistantResponse("");
                  }
                }}
                disabled={isListening}
                className={`w-full text-left p-3 rounded border transition-all ${
                  activePresetId === p.id
                    ? "bg-cyan-500/10 border-cyan-500/30 text-white"
                    : "bg-slate-900/40 border-slate-800 hover:border-cyan-500/15 text-slate-400"
                } disabled:opacity-50 cursor-pointer`}
              >
                <div className="font-mono text-xs text-slate-200">"{p.command}"</div>
                <div className="font-mono text-[9px] text-slate-500 mt-1">INTENT_DISPATCH_CODE: {p.intent}</div>
              </button>
            ))}

            <button
              onClick={() => {
                if (!isListening) {
                  setActivePresetId("custom");
                  setLogs([]);
                  setAssistantResponse("");
                }
              }}
              disabled={isListening}
              className={`w-full text-left p-3 rounded border transition-all ${
                activePresetId === "custom"
                  ? "bg-cyan-500/10 border-cyan-500/30 text-white"
                  : "bg-slate-900/40 border-slate-800 hover:border-cyan-500/15 text-slate-400"
              } disabled:opacity-50 cursor-pointer`}
            >
              <div className="font-mono text-xs text-slate-200">// TRIGGER CUSTOM COGNITIVE COMMAND</div>
              <p className="text-[10px] text-slate-500 mt-0.5">Prompt custom commands and test wake recognition thresholds.</p>
            </button>
          </div>

          {activePresetId === "custom" && (
            <div className="mb-6">
              <input
                type="text"
                value={customCommand}
                onChange={(e) => setCustomCommand(e.target.value)}
                disabled={isListening}
                placeholder="Hey Assistant, draft security script..."
                className="w-full bg-slate-950 border border-slate-800 text-slate-300 font-mono text-xs rounded p-2.5 outline-none focus:border-cyan-500/40"
              />
            </div>
          )}

          {/* Live Signal Ingestion Log Console */}
          <div className="bg-slate-950 border border-slate-900 rounded flex-1 flex flex-col h-[220px] overflow-hidden" id="voice-ingest-console">
            <div className="bg-slate-900/60 px-4 py-2 border-b border-slate-900 flex justify-between items-center font-mono text-xs text-slate-400">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                DSP_COGNITIVE_SIGNAL_LOG
              </span>
              <span>FFT: ACTIVE</span>
            </div>

            <div className="p-4 flex-1 overflow-y-auto font-mono text-xs space-y-2.5 scrollbar">
              {logs.length === 0 ? (
                <div className="text-slate-600 text-center py-10 italic">
                  Tap Aura Core or execute a command to monitor FFT audio analysis logs...
                </div>
              ) : (
                <div className="space-y-2">
                  {logs.map((log, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-slate-300">
                      <span className="text-cyan-400 shrink-0">►</span>
                      <span>{log}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Synthesized Output Banner */}
              <AnimatePresence>
                {!isListening && assistantResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded mt-4"
                  >
                    <div className="text-[10px] font-mono text-cyan-400 font-bold mb-1">// SYNTHESIZED_SPEECH_OUT</div>
                    <p className="text-xs text-slate-200 font-medium font-mono leading-relaxed">"{assistantResponse}"</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
