export type ProjectType = "repo" | "academic" | "writing";

export type Publication = {
    kind: "Journal paper" | "Book chapter";
    year: number;
    authors: string[];
    venue: string;
    details: string;
};

export type Project = {
    title: string;
    description: string;
    contribution?: string;
    /** The same project in one line, for the one-minute view. */
    brief?: { title: string; line: string };
    tags: string[];
    href: string;
    isLatest: boolean;
    type: ProjectType;
    publication?: Publication;
};

export const projects: Project[] = [
    {
        title: "Odicto",
        description: "Free, open-source voice typing for Windows, with early macOS and Linux support. Tap a hotkey, speak, and your words land at the cursor in any app.",
        contribution: "Built speech-to-text dictation with local Whisper by default (zero telemetry), live captions, LLM editing of selected text, thread memory, terminal-safe typing, and an auto-updating installer.",
        brief: { title: "Odicto", line: "Voice typing for your computer. Press two keys, speak, and the words land at the cursor." },
        tags: ["Speech-to-Text", "Whisper", "Python", "PySide6"],
        href: "https://github.com/Gargeya-Grey/Odicto",
        isLatest: true,
        type: "repo"
    },
    {
        title: "Odicto-Mobile",
        description: "Open-source Android voice keyboard that opens as a voice bar: dictate as spoken, ask AI to edit, or stream live transcription into any text field.",
        contribution: "Built raw speech-to-text (Gemini or Groq Whisper), AI editing (Gemini or OpenRouter), and live streaming. Users bring their own API keys, kept in Android Keystore, with no backend server. In beta.",
        brief: { title: "Odicto Mobile", line: "The same for your phone: an Android keyboard that writes what you say." },
        tags: ["Android", "Kotlin", "Capacitor", "Speech-to-Text"],
        href: "https://github.com/Gargeya-Grey/Odicto-Mobile",
        isLatest: true,
        type: "repo"
    },
    {
        title: "TwinAatma",
        description: "Local-first memory you own and carry between AI assistants. Notes stay as Markdown with a local SQLite full-text search index exposed over the Model Context Protocol (MCP), and changes to your profile require your explicit approval.",
        brief: { title: "TwinAatma", line: "One memory for all your AI assistants. It stays on your disk, and none of them can quietly rewrite who you are." },
        tags: ["AI Agents", "MCP", "Python", "SQLite"],
        href: "https://github.com/Gargeya-Grey/TwinAatma",
        isLatest: false,
        type: "repo"
    },
    {
        title: "Harness Arena",
        description: "An LLM evaluation lab. It runs the same tasks, 80 of them in five levels of difficulty, through Claude Code, Codex, OpenCode and other coding agents, scores the answers automatically, and compares models side by side in a local dashboard on quality, cost, latency, tokens, and reliability.",
        brief: { title: "Harness Arena", line: "The same test for every coding agent, compared side by side." },
        tags: ["LLM Evaluation", "Benchmarking", "Node.js", "CLI Harnesses"],
        href: "https://github.com/Gargeya-Grey/harness-arena",
        isLatest: true,
        type: "repo"
    },
    {
        title: "AKM",
        description: "Local Windows API-key manager (desktop app and CLI) backed by standard KeePass/KDBX vaults. Track project keys, environments, expiry, and rotation intervals with no account or server.",
        tags: ["Security", "KeePass / KDBX", "Windows", "CLI"],
        href: "https://github.com/Gargeya-Grey/akm-vault",
        isLatest: true,
        type: "repo"
    },
    {
        title: "proof",
        description: "A verification-first plugin for coding agents. One router (work) pairs workflow playbooks (pstack) with Matt Pocock's skills (grilling, test-driven development, codebase design, writing for agents) across Claude Code, Codex, Grok, and other Agent Skills hosts.",
        tags: ["AI Agents", "Agent Skills", "Claude Code", "Verification"],
        href: "https://github.com/Gargeya-Grey/proof",
        isLatest: true,
        type: "repo"
    },
    {
        title: "Adversary-Planner-Loop",
        description: "A model-agnostic Adversary Framework using strict generator-and-evaluator loops (automated Python or manual mode) to refine engineering plans, code reviews, security audits, and architecture designs.",
        tags: ["AI Agents", "Prompt Engineering", "Self-Refinement", "Python"],
        href: "https://github.com/Gargeya-Grey/Adversary-Planner-Loop",
        isLatest: false,
        type: "repo"
    },
    {
        title: "Portfolio-CV-Webpage",
        description: "The source for this digital CV: a responsive Next.js site with research citations, project filters, and a printable layout.",
        tags: ["Next.js", "TypeScript", "Cloudflare Workers"],
        href: "https://github.com/Gargeya-Grey/Portfolio-CV-Webpage",
        isLatest: false,
        type: "repo"
    },
    {
        title: "Documenter-MCP",
        description: "An MCP server that checks a repository's documentation and says whether it needs fixing or writing.",
        tags: ["AI Agents", "MCP", "Python", "LLMs"],
        href: "https://github.com/Gargeya-Grey/Documenter-MCP",
        isLatest: false,
        type: "repo"
    },
    {
        title: "DataCleanOpenEnv",
        description: "Reinforcement-learning environment for the OpenEnv Hackathon (Scaler School × Meta × Hugging Face), grading AI agents on safely cleaning a live SQLite database across four difficulty tiers.",
        tags: ["Reinforcement Learning", "FastAPI", "Docker", "SQLite"],
        href: "https://github.com/Gargeya-Grey/DataCleanOpenEnv",
        isLatest: false,
        type: "repo"
    },
    {
        title: "Automatic surface crack detection using segmentation-based deep-learning approach",
        description: "Pixel-level surface crack detection using deep learning, with a manually annotated dataset of 3,000 images.",
        brief: { title: "Automatic surface crack detection with deep learning", line: "Engineering Fracture Mechanics, 2022" },
        tags: ["Computer Vision", "Image Segmentation", "Deep Learning"],
        href: "https://doi.org/10.1016/j.engfracmech.2022.108467",
        isLatest: false,
        type: "academic",
        publication: {
            kind: "Journal paper",
            year: 2022,
            authors: ["Deepa Joshi", "Thipendra P. Singh", "Gargeya Sharma"],
            venue: "Engineering Fracture Mechanics",
            details: "Vol. 268 · Article 108467",
        },
    },
    {
        title: "Object Detection Frameworks and Services in Computer Vision",
        description: "A coauthored guide to the frameworks and services used to build object detection systems in computer vision.",
        brief: { title: "Object detection frameworks and services", line: "Book chapter, Chapman & Hall/CRC, 2022" },
        tags: ["Computer Vision", "Object Detection", "Deep Learning"],
        href: "https://doi.org/10.1201/9781003206736-2",
        isLatest: false,
        type: "academic",
        publication: {
            kind: "Book chapter",
            year: 2022,
            authors: ["Sachi Choudhary", "Rashmi Sharma", "Gargeya Sharma"],
            venue: "Object Detection with Deep Learning Models: Principles and Applications",
            details: "Chapter 2 · pp. 23–47 · Chapman & Hall/CRC",
        },
    },
    {
        title: "MSc AI Research",
        description: "Research code from an AI master’s completed with Distinction at QMUL, exploring reinforcement learning and computer vision.",
        tags: ["Research", "PyTorch", "RL", "Computer Vision"],
        href: "https://github.com/Gargeya-Grey/MSc-Artificial-Intelligence",
        isLatest: false,
        type: "academic"
    },
    {
        title: "Analytics Vidhya",
        description: "17 articles on data science and machine learning.",
        tags: ["Writing", "Data Science", "Machine Learning"],
        href: "https://www.analyticsvidhya.com/blog/author/gargeya/",
        isLatest: false,
        type: "writing"
    }
];
