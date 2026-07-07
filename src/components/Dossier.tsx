/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { BookOpen, Briefcase, GraduationCap, Trophy, Sparkles, Languages, Eye } from "lucide-react";

export default function Dossier() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
      id="dossier-root"
    >
      {/* Profile Overview Banner */}
      <motion.div
        variants={itemVariants}
        className="relative p-6 bg-white/5 border border-white/10 rounded-lg overflow-hidden tech-corner-tl tech-corner-br"
        id="profile-banner"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF]/10 via-transparent to-[#00F0FF]/5" />
        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-xs font-mono bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] mb-2 font-black">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
              COGNITIVE PATH: SECURE
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-black tracking-tighter text-white mb-1">
              Karish K S
            </h1>
            <p className="text-lg font-mono text-[#00F0FF] font-bold">
              AI Generalist // Cybersecurity Researcher
            </p>
            <p className="text-sm text-slate-300 mt-2 max-w-xl font-light">
              Pioneering the intersection of autonomous AI agent orchestration, real-time threat intelligence models, and cognitive behavior systems. Specialize in designing secure system architectures.
            </p>
          </div>
          <div className="flex flex-col items-end text-right font-mono text-xs text-slate-400 gap-1.5">
            <div><span className="text-[#00F0FF]">LOC:</span> Coimbatore, Tamil Nadu, India</div>
            <div><span className="text-[#00F0FF]">NET:</span> NODE_IN_ACTIVE_ORBIT</div>
            <div><span className="text-[#00F0FF]">DEPLOY:</span> FULL_STACK_INTEGRITY</div>
          </div>
        </div>

        {/* Intelligence Thesis Quote Callout directly matching Bold Typography style */}
        <div className="mt-6 p-4 bg-white/[0.03] border-l-2 border-[#00F0FF] h-full">
          <h3 className="text-[0.65rem] uppercase tracking-widest opacity-40 mb-2 font-mono">// Intelligence_Thesis</h3>
          <p className="text-lg leading-snug font-medium text-gray-200 italic underline decoration-white/20 underline-offset-4">
            "Architecting the intersection of autonomous agent orchestration and psychological behavioral modeling."
          </p>
        </div>
      </motion.div>

      {/* Main Grid: Education & Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="dossier-main-grid">
        
        {/* Experience & Symposia */}
        <div className="space-y-6" id="experience-symposia-column">
          {/* Work Log */}
          <motion.div
            variants={itemVariants}
            className="p-6 bg-white/5 border border-white/10 rounded-lg relative"
            id="experience-block"
          >
            <div className="absolute top-0 right-0 p-2 text-slate-500 font-mono text-xs select-none">
              SEC_ID: PX-002
            </div>
            <h2 className="text-xl font-display font-black text-white mb-6 flex items-center gap-3 border-b border-white/10 pb-3 uppercase tracking-tight">
              <Briefcase className="text-[#00F0FF] w-5 h-5" />
              <span>Professional Log</span>
            </h2>

            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-[#00F0FF]/30 hover:border-[#00F0FF] transition-colors">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#00F0FF] border border-slate-950" />
                <div className="flex justify-between items-start gap-4 mb-1">
                  <h3 className="font-bold text-white text-base">Luisant Software Solutions</h3>
                  <span className="text-xs font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-2 py-0.5 rounded border border-[#00F0FF]/30 font-semibold whitespace-nowrap">
                    2026.06 - 2026.07
                  </span>
                </div>
                <div className="text-sm font-mono text-slate-300 mb-2">
                  Data Science Intern
                </div>
                <ul className="text-xs text-slate-400 space-y-2 list-disc pl-4 font-light">
                  <li>Selected for a highly competitive 1.5-month internship role within the core Data Science Team.</li>
                  <li>Spearheaded research assignments, modeling methodologies, and system validations under executive supervisor direction.</li>
                  <li>Executed data cleaning pipelines and explored custom prediction models.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Extracurricular Leadership */}
          <motion.div
            variants={itemVariants}
            className="p-6 bg-white/5 border border-white/10 rounded-lg relative"
            id="symposia-block"
          >
            <div className="absolute top-0 right-0 p-2 text-slate-500 font-mono text-xs select-none">
              EVENT_ID: TX-2026
            </div>
            <h2 className="text-xl font-display font-black text-white mb-6 flex items-center gap-3 border-b border-white/10 pb-3 uppercase tracking-tight">
              <Trophy className="text-cyber-orange w-5 h-5" />
              <span className="text-white">Symposium Coordination</span>
            </h2>

            <div className="space-y-6">
              <div className="relative pl-6 border-l-2 border-orange-500/30 hover:border-orange-500 transition-colors">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-cyber-orange border border-slate-950" />
                <div className="flex justify-between items-start gap-4 mb-1">
                  <h3 className="font-bold text-white text-base">TEXPERIA 2026 Technical Symposium</h3>
                  <span className="text-xs font-mono text-cyber-orange bg-cyber-orange/10 px-2 py-0.5 rounded border border-cyber-orange/30 font-black uppercase tracking-widest whitespace-nowrap">
                    Event Organizer
                  </span>
                </div>
                <div className="text-sm font-mono text-slate-300 mb-2">
                  Runtime Rumble & Crowd Logistics
                </div>
                <ul className="text-xs text-slate-400 space-y-2 list-disc pl-4 font-light">
                  <li>Structured, gamified, and audited the high-octane **"Runtime Rumble"** technical competition, mapping out a brutal two-round system ending in a rapid-fire 10-code debugging sprint.</li>
                  <li>Coordinated crowd pulling structures and public event outreach, driving record-breaking attendance metrics for the symposium panels.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Education & Areas of Interest */}
        <div className="space-y-6" id="education-interests-column">
          {/* Education Log */}
          <motion.div
            variants={itemVariants}
            className="p-6 bg-white/5 border border-white/10 rounded-lg relative"
            id="education-block"
          >
            <div className="absolute top-0 right-0 p-2 text-slate-500 font-mono text-xs select-none">
              EDU_ID: CL-001
            </div>
            <h2 className="text-xl font-display font-black text-white mb-6 flex items-center gap-3 border-b border-white/10 pb-3 uppercase tracking-tight">
              <GraduationCap className="text-[#00F0FF] w-5 h-5" />
              <span>Academic Credentials</span>
            </h2>

            <div className="space-y-6">
              {/* College */}
              <div className="relative pl-6 border-l-2 border-[#00F0FF]/30 hover:border-[#00F0FF] transition-colors">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#00F0FF] border border-slate-950" />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-1.5">
                  <h3 className="font-bold text-white text-base">SNS College of Engineering</h3>
                  <span className="text-[0.65rem] font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-2 py-0.5 rounded border border-[#00F0FF]/30 font-black uppercase tracking-widest whitespace-nowrap">
                    EST. GRADUATION 2028
                  </span>
                </div>
                <div className="text-sm font-mono text-slate-300 mb-2">
                  B.E. Computer Science and Engineering (IoT, Cyber, Blockchain)
                </div>
                <div className="text-xs text-slate-400 leading-relaxed font-light">
                  Specialization focus in <strong className="text-[#00F0FF] font-semibold">IoT, Cybersecurity, and Blockchain Technology</strong>. Mastering full-spectrum cryptographic infrastructure, decentralized ledgers, and automated threat mapping vectors.
                </div>
              </div>

              {/* School */}
              <div className="relative pl-6 border-l-2 border-[#00F0FF]/30 hover:border-[#00F0FF] transition-colors">
                <div className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#00F0FF] border border-slate-950" />
                <div className="flex justify-between items-start gap-4 mb-1">
                  <h3 className="font-bold text-white">Holy Cross Matriculation Higher Secondary School</h3>
                  <span className="text-xs font-mono text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                    2022 - 2024
                  </span>
                </div>
                <div className="text-sm font-mono text-slate-300 mb-1">
                  Salem, India // Secondary Education
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Areas of Focus */}
          <motion.div
            variants={itemVariants}
            className="p-6 bg-white/5 border border-white/10 rounded-lg relative"
            id="interests-block"
          >
            <h2 className="text-xl font-display font-black text-white mb-6 flex items-center gap-3 border-b border-white/10 pb-3 uppercase tracking-tight">
              <Eye className="text-[#00F0FF] w-5 h-5" />
              <span>Cognitive Vectors & Interests</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Solid Cyan Stark Brutalist Focus Box */}
              <div className="p-4 bg-[#00F0FF] text-black rounded hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[10px] font-black tracking-widest mb-1">// SECURITY_INTELLIGENCE</div>
                  <h4 className="text-sm font-black uppercase tracking-tight mb-1">Cybersecurity & Threat</h4>
                  <p className="text-xs text-black/80 leading-relaxed font-semibold">Vulnerability classification, MITRE ATT&CK maps, packet scanning, and payload sanitization.</p>
                </div>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded hover:border-white/30 transition-colors">
                <div className="font-mono text-xs text-[#00F0FF] mb-1">// COGNITIVE_SYSTEMS</div>
                <h4 className="text-sm font-bold text-white mb-1">Practical AI & Deployment</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">Agent workflows orchestration, neural compiler models, voice triggers, ONNX deploy architectures.</p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded hover:border-white/30 transition-colors">
                <div className="font-mono text-xs text-cyber-orange mb-1">// DIGITAL_MEDIA</div>
                <h4 className="text-sm font-bold text-white mb-1">UI/UX & Digital Aesthetics</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">Futuristic high-fidelity interactive designs, fluid grid layouts, and advanced typography.</p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded hover:border-white/30 transition-colors">
                <div className="font-mono text-xs text-cyber-violet mb-1">// BEHAVIORAL_SCIENCE</div>
                <h4 className="text-sm font-bold text-white mb-1">Clinical & Cognitive Psychology</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-light">Cognitive structures, heuristic behavioral models, and conversational systems feedback.</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Network Diagnostics & Developer Coordinates */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        id="dossier-developer-coordinates"
      >
        {/* Known Programming Languages */}
        <div className="p-6 bg-white/5 border border-white/10 rounded-lg relative flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-2 text-slate-500 font-mono text-xs select-none">
            LANG_SYS: SEC_0
          </div>
          <div>
            <h2 className="text-xl font-display font-black text-white mb-4 flex items-center gap-3 border-b border-white/10 pb-3 uppercase tracking-tight">
              <BookOpen className="text-[#00F0FF] w-5 h-5" />
              <span>Programming Languages</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {[
                { name: "Python", level: "Advanced" },
                { name: "JavaScript", level: "Advanced" },
                { name: "TypeScript", level: "Advanced" },
                { name: "C++", level: "Intermediate" },
                { name: "C", level: "Intermediate" },
                { name: "SQL", level: "Advanced" },
                { name: "Java", level: "Intermediate" },
                { name: "HTML5/CSS3", level: "Expert" }
              ].map((lang, idx) => (
                <div 
                  key={idx}
                  className="px-3 py-2 bg-white/[0.03] border border-white/10 rounded font-mono text-xs flex justify-between items-center gap-4 hover:border-[#00F0FF]/40 transition-colors"
                >
                  <span className="text-white font-bold">{lang.name}</span>
                  <span className="text-[#00F0FF] text-[10px] uppercase font-black tracking-widest">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Coordinates & Network Connections */}
        <div className="p-6 bg-white/5 border border-white/10 rounded-lg relative flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-2 text-slate-500 font-mono text-xs select-none">
            COMM_LINK: V3
          </div>
          <div>
            <h2 className="text-xl font-display font-black text-white mb-4 flex items-center gap-3 border-b border-white/10 pb-3 uppercase tracking-tight">
              <Sparkles className="text-[#00F0FF] w-5 h-5" />
              <span>Network Coordinates</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a 
                href="https://www.linkedin.com/in/karish-k-s-snsinstitutions/" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="p-3 bg-white/[0.02] border border-white/10 rounded hover:border-[#00F0FF] hover:bg-[#00F0FF]/5 transition-all group flex flex-col justify-between"
              >
                <div className="text-[10px] font-mono text-[#00F0FF] font-black tracking-wider uppercase mb-1">// LINKEDIN</div>
                <div className="text-sm text-white font-bold truncate group-hover:text-[#00F0FF]">in/karish-k-s-...</div>
              </a>

              <a 
                href="https://github.com/karish-129" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="p-3 bg-white/[0.02] border border-white/10 rounded hover:border-[#00F0FF] hover:bg-[#00F0FF]/5 transition-all group flex flex-col justify-between"
              >
                <div className="text-[10px] font-mono text-[#00F0FF] font-black tracking-wider uppercase mb-1">// GITHUB</div>
                <div className="text-sm text-white font-bold truncate group-hover:text-[#00F0FF]">github/karish-129</div>
              </a>

              <a 
                href="https://leetcode.com/u/ks_karish129/" 
                target="_blank" 
                referrerPolicy="no-referrer"
                rel="noreferrer"
                className="p-3 bg-white/[0.02] border border-white/10 rounded hover:border-[#00F0FF] hover:bg-[#00F0FF]/5 transition-all group flex flex-col justify-between"
              >
                <div className="text-[10px] font-mono text-[#00F0FF] font-black tracking-wider uppercase mb-1">// LEETCODE</div>
                <div className="text-sm text-white font-bold truncate group-hover:text-[#00F0FF]">u/ks_karish129</div>
              </a>

              <div 
                className="p-3 bg-white/[0.02] border border-white/10 rounded hover:border-[#00F0FF]/40 transition-all flex flex-col justify-between"
              >
                <div className="text-[10px] font-mono text-[#00F0FF] font-black tracking-wider uppercase mb-1">// SECURE_VOICE</div>
                <div className="text-sm text-white font-bold">+91 94877 47978</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Grid - Language and Systems Status */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
        id="dossier-footer"
      >
        <div className="p-5 bg-white/5 border border-white/10 rounded-lg flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Languages className="text-[#00F0FF] w-5 h-5" />
            <div>
              <h4 className="font-bold text-sm text-white">Language Processing</h4>
              <p className="text-xs text-slate-400">Native + Professional/Fluent</p>
            </div>
          </div>
          <div className="flex gap-2 font-mono text-xs">
            <span className="px-2.5 py-1 bg-white/10 border border-white/20 text-white rounded font-bold">TAMIL: NATIVE</span>
            <span className="px-2.5 py-1 bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] rounded font-bold">ENGLISH: FLUENT</span>
          </div>
        </div>

        <div className="p-5 bg-white/5 border border-white/10 rounded-lg flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="text-cyber-violet w-5 h-5" />
            <div>
              <h4 className="font-bold text-sm text-white">Digital Fingerprint</h4>
              <p className="text-xs text-slate-400">Unique cryptographic telemetry</p>
            </div>
          </div>
          <div className="font-mono text-[10px] text-slate-500 truncate max-w-[180px] bg-white/5 p-2 rounded border border-white/10">
            SHA256: 8f4ed4b3b5e27de1fd74...
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
