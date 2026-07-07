/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export type SubsystemType = 'DOSSIER' | 'AGENT_ARC' | 'NEURO_WALL' | 'VOICE_ASSISTANT';

export interface SystemDiagnostic {
  label: string;
  value: string | number;
  status: 'nominal' | 'warning' | 'critical' | 'processing';
}

// Agent Arc Interface
export interface AgentNode {
  id: string;
  name: string;
  type: 'coordinator' | 'planner' | 'coder' | 'evaluator' | 'security';
  status: 'idle' | 'active' | 'completed' | 'error';
  progress: number;
  message: string;
  x: number;
  y: number;
}

export interface AgentWorkflowLog {
  id: string;
  timestamp: string;
  agentName: string;
  message: string;
  type: 'info' | 'success' | 'warn' | 'error';
}

// Neuro Wall Interface
export interface HttpPacket {
  id: string;
  timestamp: string;
  sourceIp: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  payload: string;
  threatScore: number; // 0 to 100
  classification: 'Normal' | 'SQL Injection' | 'XSS Payload' | 'Directory Traversal' | 'Command Injection' | 'Anomalous Behavior';
  mitreTechnique?: string;
  status: 'PASSED' | 'ALERT' | 'BLOCKED';
}

// MITRE ATT&CK Matrix Interface
export interface MitreTechnique {
  id: string;
  name: string;
  category: 'Initial Access' | 'Execution' | 'Persistence' | 'Defense Evasion' | 'Credential Access' | 'Discovery' | 'Lateral Movement' | 'Collection' | 'Command and Control' | 'Exfiltration';
  description: string;
  mitigation: string;
  mappedSkill: string;
}
