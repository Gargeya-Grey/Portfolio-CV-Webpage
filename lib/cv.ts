/**
 * Every job and study, once. The poster's list, the ten seconds, the one-minute table, the five
 * minutes and the PDF all read from here, so a changed fact changes everywhere.
 */
export type YearMonth = readonly [year: number, month: number];

export type Entry = {
  /** The page anchor is `experience-<id>`; old links use it. */
  id: string;
  kind: "work" | "study";
  name: string;
  /** The full name, where the one-minute name is shortened. */
  fullName?: string;
  role: string;
  fullRole?: string;
  place: string;
  start: YearMonth;
  /** null: it goes on today. */
  end: YearMonth | null;
  link?: { href: string; label?: string };
  /** One or two lines for one minute. */
  short: string;
  /** The whole entry, for five minutes and for paper. */
  long: { text: string; points?: readonly string[]; tags: readonly string[] };
  /** The poster's list: its own names where a reader meets the entry for the first time. */
  poster?: { name?: string; role?: string; line: string; /** In a few words, when the light desk puts the light on it. */ proof?: string };
  /** A job next to the others: a thin line on the axis, so that it does not outweigh them. */
  beside?: true;
  /** A word that keeps moving between the views: its id, and how it reads in each text. */
  fly?: { id: string; words: readonly string[] };
};

export const work: readonly Entry[] = [
  {
    id: "edudojo",
    kind: "work",
    name: "Edudojo",
    role: "Founder & Chief Architect",
    place: "Remote",
    start: [2026, 5],
    end: null,
    link: { href: "https://edudojo.ai" },
    short: "Socratic AI for learning and assessment. In beta, and in a pilot with a 3,000-student institute.",
    long: {
      text: "Founded and architected Edudojo end to end: a Socratic AI coach for learning and assessment, built on large language models (LLMs) and shaped around how each learner thinks. Launched, in beta.",
      points: [
        "Designed AI agents that ask the next question instead of writing the answer, in English and Hindi, with an architecture designed for more languages.",
        "Keeps a human in the loop: every draft is saved, so teachers can replay the work and the coach chat, and decide the grade themselves.",
        "Edudojo is piloting with Parishkar, a 3,000-student institute whose management is invested in testing and improving it.",
        "Building progress tracking for learners, teachers, and evaluators to measure support over time. Individual journeys help teachers and AI tailor its content, approach, and timing.",
      ],
      tags: ["AI architecture", "Generative AI", "LLM agents", "OpenRouter", "Supabase", "Google Cloud", "Vercel", "Education strategy"],
    },
    poster: {
      proof: "In a pilot with a 3,000-student institute",
      line: "Socratic AI for learning and assessment, in English and Hindi. Edudojo is piloting with Parishkar, a 3,000-student institute whose management is invested in testing and improving it.",
    },
  },
  {
    id: "evolve",
    kind: "work",
    name: "Evvolv",
    role: "Founding Member & Lead AI Architect",
    place: "Delhi, India · Remote",
    start: [2025, 11],
    end: [2026, 5],
    short: "Co-founded it, and led the design of multi-agent AI workers for small businesses.",
    long: {
      text: "Co-founded Evvolv as an AI consultancy, which pivoted to building generative AI workers for small and medium enterprises (SMEs).",
      points: [
        "Led the solution architecture of multi-agent systems and agentic workflows (Python, n8n) that support human teams across day-to-day operations.",
        "Produced product video demos and represented Evvolv at events, including the IIT Delhi Alumni Meet 2025.",
      ],
      tags: ["Multi-agent systems", "AI agents", "Workflow automation", "Python", "n8n", "Solution architecture"],
    },
    poster: {
      proof: "Multi-agent AI workers for small businesses",
      line: "Co-founded it as an AI consultancy, then led the architecture of multi-agent AI workers for small and medium businesses.",
    },
  },
  {
    id: "rvs",
    kind: "work",
    name: "RVS Consensus+",
    role: "Data Scientist & Automation Specialist",
    place: "London, UK",
    start: [2024, 7],
    end: [2025, 11],
    short: "Idea to production about 20× faster, plus 5+ hours a day saved at the busiest time of the month. Data from 15+ top-tier global banks.",
    long: {
      text: "Built Python and SQL data pipelines and real-time dashboards (Dash, Plotly) for a FinTech team, processing 10M+ transaction rows from SIX, Reuters, and 15+ global Tier-1 banks, including four of the 29 banks the Financial Stability Board names as globally systemically important.",
      points: [
        "Made the path from idea to demo to production approximately 20× faster by standardizing Python prototyping and dashboard templates across the team. Clients saw bespoke ideas as working demos, and their feedback went straight back in.",
        "The shared templates also made the work easier to maintain, share and reproduce, and helped the team decide faster.",
        "Saved a further 5+ hours a day in the mid-month and month-end reporting periods, the busiest of the month, with a suite of tools that automated bank rate-submission operations.",
      ],
      tags: ["Python", "SQL", "Data pipelines", "Data visualization", "Dash", "Plotly", "Process automation"],
    },
    poster: {
      proof: "Idea to production about 20× faster",
      line: "Idea to production about 20× faster. A suite of automation tools saved another 5+ hours a day at mid-month and month end, the busiest time. The data: 10 million+ transaction rows from SIX, Reuters and 15+ top-tier global banks.",
    },
    fly: { id: "banks", words: ["15+ top-tier global banks", "15+ global Tier-1 banks"] },
  },
  {
    id: "imperial",
    kind: "work",
    name: "Imperial College London",
    role: "Machine Learning Consultant",
    place: "London, UK",
    start: [2023, 7],
    end: [2023, 10],
    // The rank is new every June: look at topuniversities.com, and change the ten seconds with it.
    short: "AI control for flapping-wing drones, at a university ranked 2nd in the world (QS 2027).",
    long: {
      text: "Developed data-driven machine learning control methods for flapping-wing micro-aerial vehicles at the Flapping Wing MAV Lab.",
      tags: ["Machine learning", "Robotics", "Control systems"],
    },
    poster: {
      proof: "Control for flapping-wing drones",
      line: "Data-driven control for flapping-wing micro-aerial vehicles, at the Flapping Wing MAV Lab.",
    },
    fly: { id: "drones", words: ["flapping-wing drones", "flapping-wing micro-aerial vehicles"] },
  },
  {
    id: "mitchells",
    beside: true,
    kind: "work",
    name: "All Bar One, Leicester Square",
    role: "VIP Bartender",
    fullRole: "VIP Bartender · Mitchells & Butlers / Compass Group",
    place: "London, UK",
    start: [2022, 12],
    end: [2025, 11],
    short: "Alongside the rest, a packed bar full of tourists in central London: reading a room, staying a team under pressure.",
    long: {
      text: "Alongside the technical work, and while pursuing my master’s. A hands-on education in customer communication, reading a room, teamwork under pressure, and thinking on my feet.",
      tags: [],
    },
  },
];

export const studies: readonly Entry[] = [
  {
    id: "msc",
    kind: "study",
    name: "MSc in AI, with Distinction",
    fullName: "Master of Science with Distinction in Artificial Intelligence",
    role: "Queen Mary University of London",
    place: "London, UK",
    start: [2022, 9],
    end: [2023, 9],
    link: { href: "https://github.com/Gargeya-Grey/MSc-Artificial-Intelligence", label: "Explore the research" },
    short: "Reinforcement learning and computer vision.",
    long: {
      text: "Deep learning, computer vision, and large language models. Dissertation on unsupervised machine translation using visual signals as rewards for reinforcement learning (RL): fine-tuned a pretrained transformer translation model with proximal policy optimization (PPO).",
      tags: ["PyTorch", "Hugging Face Transformers", "TRL", "Reinforcement learning", "Natural language processing (NLP)"],
    },
    poster: {
      name: "Queen Mary University of London",
      role: "MSc in Artificial Intelligence, with\u00a0Distinction",
      line: "Research in reinforcement learning and computer vision, after a B.Tech. in Computer Science with Honors in Dehradun.",
    },
  },
  {
    id: "btech",
    kind: "study",
    name: "B.Tech. in Computer Science",
    fullName: "Bachelor of Technology (B.Tech.) in Computer Science, with Honors",
    role: "UPES, Dehradun, with Honors",
    fullRole: "University of Petroleum & Energy Studies (UPES)",
    place: "Dehradun, India",
    start: [2018, 6],
    end: [2022, 8],
    short: "Cyber security and forensics. 8.77 CGPA.",
    long: {
      text: "8.77 CGPA. Specialized in Cyber Security and Forensics; independently studied machine learning and deep learning. Student Placement Representative in the final year.",
      tags: ["Computer science", "Cyber security", "Machine learning"],
    },
  },
];

/** The PDF's opening. The screen has its own, warmer one in components/Cv.tsx. */
export const summary =
  "AI engineer and founder who takes applications on large language models (LLMs) from idea to working product: AI agents and multi-agent systems, LLM evaluation, Model Context Protocol (MCP) servers, and speech-to-text tools. Founder of Edudojo, a Socratic AI coach in beta. Before that: founding member and lead AI architect at Evvolv; data scientist at RVS Consensus+, with Python and SQL pipelines over 10M+ rows from 15+ global banks; and machine learning consultant at Imperial College London. MSc in Artificial Intelligence with Distinction, and co-author of a journal paper on deep learning for computer vision. Began in professional theatre, and cares how a system speaks and listens. Open to consulting.";

/** Each item is shown by a job on this page, a public repository or the public profile. Nothing else goes in. */
export const skills: readonly { name: string; items: readonly string[] }[] = [
  {
    name: "AI and LLM engineering",
    items: ["Large language models (LLMs)", "generative AI", "AI agents", "multi-agent systems", "agentic workflows", "tool use", "prompt engineering", "structured outputs", "retrieval-augmented generation (RAG)", "LangChain", "Model Context Protocol (MCP)", "LLM evaluation (evals)"],
  },
  {
    name: "Machine learning",
    items: ["Deep learning", "computer vision", "reinforcement learning (RL)", "natural language processing (NLP)", "speech-to-text (Whisper)", "fine-tuning", "PyTorch", "Hugging Face Transformers", "TensorFlow", "scikit-learn", "pandas"],
  },
  {
    name: "Programming and data",
    items: ["Python", "SQL", "TypeScript", "JavaScript", "Kotlin", "data pipelines", "Dash", "Plotly", "SQLite", "Supabase (PostgreSQL)", "n8n"],
  },
  {
    name: "Product engineering",
    items: ["REST APIs", "FastAPI", "Django", "Next.js", "React", "Node.js", "Docker", "CI/CD with GitHub Actions", "automated testing", "Google Cloud", "Vercel", "Cloudflare"],
  },
  {
    name: "Ways of working",
    items: ["AI consulting", "AI solution architecture", "technical leadership", "rapid prototyping", "directing AI coding agents (Claude Code, Codex)", "technical writing"],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "May 2026 to now", "Jul to Oct 2023", "Jul 2024 to Nov 2025" */
export function dates({ start, end }: Entry): string {
  const month = ([, m]: YearMonth) => MONTHS[m - 1];
  if (!end) return `${month(start)} ${start[0]} to now`;
  if (start[0] === end[0]) return `${month(start)} to ${month(end)} ${end[0]}`;
  return `${month(start)} ${start[0]} to ${month(end)} ${end[0]}`;
}

/** "May 2026 – Present", "Jul 2023 – Oct 2023": the form that CV software reads. */
export function paperDates({ start, end }: Entry): string {
  const month = ([year, m]: YearMonth) => `${MONTHS[m - 1]} ${year}`;
  return `${month(start)} – ${end ? month(end) : "Present"}`;
}

/** "2026 to now", "2023", "2024 to 2025" */
export function years({ start, end }: Entry): string {
  if (!end) return `${start[0]} to now`;
  return start[0] === end[0] ? `${start[0]}` : `${start[0]} to ${end[0]}`;
}
