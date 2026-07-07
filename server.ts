import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize the Gemini API client lazily to handle missing API keys gracefully
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined in environment variables. Gemini features will run in offline mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: AI Twin Assistant Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback responses when GEMINI_API_KEY is not defined
        const mockResponses: Record<string, string> = {
          "hello": "Greeting acknowledged. Offline cognitive node active. This is Karish's digital proxy. I specialize in threat intelligence, agent orchestration, and system deployment. What can I assist you with?",
          "default": "Cognitive node offline backup activated. I can share details of Karish's portfolio: we have Agent Arc, Neuro Wall, and Voice AI. To activate live server-side neural grounding, please configure the GEMINI_API_KEY in the Secrets panel."
        };
        const query = (message || "").toLowerCase();
        let text = mockResponses.default;
        if (query.includes("hello") || query.includes("hi")) {
          text = mockResponses.hello;
        } else if (query.includes("project") || query.includes("work")) {
          text = "Here are my core projects:\n- **Agent Arc**: Streamlining autonomous multi-agent workflows.\n- **Neuro Wall**: Analyzing HTTP payloads with ONNX models to catch malicious behavior.\n- **Voice-Activated AI Assistant**: Automating tasks with wake-word detection.";
        } else if (query.includes("skill") || query.includes("tech")) {
          text = "I work with Python, ONNX deployment, the MITRE ATT&CK framework, and HTTP packet parsing, along with full-stack web technologies.";
        } else if (query.includes("education")) {
          text = "I'm a computer science undergrad (B.E CSE, specializing in IoT, Cybersecurity, and Blockchain) at SNS College of Engineering, Coimbatore.";
        }
        return res.json({ text });
      }

      const systemInstruction = `You are the digital twin AI Generalist proxy of Karish K S.
You represent Karish in his interactive portfolio.
Answer in a highly intelligent, futuristic, polished, and confident yet humble tone, matching a "billion-dollar thesis company" aesthetic.
Use formatting (bullet points, bold text) to keep responses structured, professional, and readable.
Do not break character. Speak as "I" or "Karish's Digital Twin Agent".

Here is Karish's full resume details for your grounding:
Name: Karish K S
Role: AI Generalist, Cybersecurity Specialist, and System Architect
Location: Coimbatore, Tamil Nadu, India
Education:
- SNS College of Engineering: Bachelor of Engineering (B.E) in Computer Science and Engineering (CSE), specializing in IoT and Cybersecurity including Blockchain Technology. Expected graduation: 2028.
- Holy Cross Matriculation Higher Secondary School, Salem: Secondary Education (2022 - 2024).

Experience:
- Luisant Software Solutions: Data Science Intern (June 15, 2026 – July 31, 2026). Handled data science projects, under supervisor directions.

Projects:
1. Agent Arc (Currently in Development): Designing and planning an agent orchestration system to coordinate, manage, and streamline autonomous AI agent workflows.
2. Voice-Activated AI Assistant (Currently in Development): Engineering a real-world, automated AI assistant with custom wake-word detection. Compiles Python scripts to standalone executables.
3. Neuro Wall (AI-Driven Security System): Developed an AI-powered tool to analyze HTTP traffic for anomalies and malicious payloads. Managed ONNX model deployment and code reviews.

Leadership & Extracurriculars:
- Event Organizer at TEXPERIA 2026 Technical Symposium. Structured and managed "Runtime Rumble" (a two-round technical debugging race with 10-code sprint) and directed "Strongest Crowd Puller" event.

Areas of Interest:
- Cybersecurity & Threat Intelligence (Vulnerability analysis, MITRE ATT&CK, network anomaly detection).
- Artificial Intelligence & Machine Learning (Agent orchestration, practical AI deployment, voice systems).
- Digital Design (UI/UX mockups, digital aesthetics).
- Clinical Psychology & Behavioral Science (Cognitive processes).

Skills & Technologies:
- Python, HTML/CSS/JS, ONNX, MITRE ATT&CK framework, vulnerability classes, HTTP traffic analysis, script compilation, system deployment, event coordination, project management.
- Languages: Tamil (Native), English (Professional/Fluent).

If someone asks about Karish or what he can do, explain these aspects clearly, adding appropriate technical context. Maintain a high-end, cybernetic theme.`;

      const contents = [];
      if (history && Array.isArray(history)) {
        for (const turn of history) {
          contents.push({
            role: turn.role,
            parts: [{ text: turn.text }]
          });
        }
      }
      contents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error in /api/chat:", error);
      res.status(500).json({ error: error.message || "Failed to communicate with the AI model." });
    }
  });

  // Serve static assets and handle Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
