/**
 * Every job and study, once. The poster's list, the ten seconds, the one-minute table, the five
 * minutes and the print all read from here, so a changed fact changes everywhere.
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
  poster?: { name?: string; role?: string; line: string };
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
    short: "Socratic AI for learning and assessment. In beta, in English and Hindi.",
    long: {
      text: "Building Socratic AI for learning and assessment, shaped around how each learner thinks. In beta.",
      points: [
        "English and Hindi today, with an architecture designed for more languages.",
        "Edudojo is piloting with Parishkar, a 3,000-student institute whose management is invested in testing and improving it.",
        "Building progress tracking for learners, teachers, and evaluators to measure support over time. Individual journeys help teachers and AI tailor its content, approach, and timing.",
      ],
      tags: ["AI architecture", "Generative AI", "Education strategy"],
    },
    poster: {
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
      text: "Co-founded Evvolv initially as an AI consultancy before pivoting to architect generative AI workers and multi-agent workflows (Python, n8n) for small and medium enterprises.",
      points: [
        "Led architecture for multi-agent systems supporting human teams across day-to-day operations.",
        "Produced product video demos and represented Evvolv at technology events, including the IIT Delhi Alumni Meet 2025, before the founding team parted ways.",
      ],
      tags: ["Multi-agent systems", "Python", "n8n", "Solution architecture"],
    },
    poster: {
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
    short: "Data from 15+ global banks, 10M+ rows. Idea to production about 20× faster.",
    long: {
      text: "Built data pipelines and real-time dashboards processing 10M+ transaction rows from SIX, Reuters, and 15+ global Tier-1 banks, including four of the 29 banks the Financial Stability Board names as globally systemically important.",
      points: [
        "Standardized Python prototyping and dashboard templates across the team, making the path from idea to demo to production approximately 20× faster.",
        "Automated bank rate-submission operations around mid-month and month-end reporting, saving 5+ hours daily.",
      ],
      tags: ["Python", "SQL", "Data pipelines", "Dash / Plotly"],
    },
    poster: {
      line: "More than 10 million transaction rows from SIX, Reuters and 15+ global banks. Idea to production about 20× faster, and 5+ hours saved every day.",
    },
    fly: { id: "banks", words: ["15+ global banks", "15+ global Tier-1 banks"] },
  },
  {
    id: "imperial",
    kind: "work",
    name: "Imperial College London",
    role: "Machine Learning Consultant",
    place: "London, UK",
    start: [2023, 7],
    end: [2023, 10],
    short: "Data-driven control for flapping-wing drones.",
    long: {
      text: "Developed data-driven control methods for flapping-wing micro-aerial vehicles at the Flapping Wing MAV Lab.",
      tags: ["Machine learning", "Robotics", "Control systems"],
    },
    poster: {
      line: "Data-driven control for flapping-wing micro-aerial vehicles, at the Flapping Wing MAV Lab.",
    },
    fly: { id: "drones", words: ["flapping-wing drones", "flapping-wing micro-aerial vehicles"] },
  },
  {
    id: "mitchells",
    kind: "work",
    name: "All Bar One, Leicester Square",
    role: "VIP Bartender",
    fullRole: "VIP Bartender · Mitchells & Butlers / Compass Group",
    place: "London, UK",
    start: [2022, 12],
    end: [2025, 11],
    short: "Alongside the rest: reading a room, staying a team under pressure.",
    long: {
      text: "Alongside the technical work, and while pursuing my master’s. A hands-on education in reading a room, teamwork under pressure, and thinking on my feet.",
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
      text: "Deep learning, computer vision, and large language models. Dissertation on unsupervised machine translation using visual signals as rewards for reinforcement learning.",
      tags: [],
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
    role: "UPES, Dehradun, with Honors",
    fullRole: "University of Petroleum & Energy Studies, with Honors",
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

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "May 2026 to now", "Jul to Oct 2023", "Jul 2024 to Nov 2025" */
export function dates({ start, end }: Entry): string {
  const month = ([, m]: YearMonth) => MONTHS[m - 1];
  if (!end) return `${month(start)} ${start[0]} to now`;
  if (start[0] === end[0]) return `${month(start)} to ${month(end)} ${end[0]}`;
  return `${month(start)} ${start[0]} to ${month(end)} ${end[0]}`;
}

/** "2026 to now", "2023", "2024 to 2025" */
export function years({ start, end }: Entry): string {
  if (!end) return `${start[0]} to now`;
  return start[0] === end[0] ? `${start[0]}` : `${start[0]} to ${end[0]}`;
}
