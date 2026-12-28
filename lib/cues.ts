/**
 * The light desk: what the page answers when a visitor types one line. Every reply is written here, once, and every
 * fact in it is also in lib/cv.ts or lib/data.ts. A model may choose among them (lib/pickCue.ts, on the server);
 * where it does not answer, the plain rules in this file choose. Loaded only when somebody uses the field.
 */
const MAIL = "mailto:contact@sgargeya.com";
const PDF = "/Gargeya-Sharma-CV.pdf";
const write = { label: "Write to me", href: MAIL };
const wall = (label: string) => ({ label, href: "#lab" });
const job = (id: string, label: string) => ({ label, href: "#experience-" + id });

type Reply = {
  /** What the rules listen for: words split by ", ", "*" is any ending. The first cue that hears something wins. */
  hears: string;
  says: string;
  /** Ids from lib/cv.ts, the most fitting first. None: the light goes to him. */
  lit?: readonly string[];
  /** The house lights go here. Without it they go down, so that the beam can be seen. */
  light?: number;
  next: { label: string; href: string };
};

const REPLIES = {
  // Before any fun.
  crisis: {
    hears: "", // inDanger() below
    says: "That matters more than anything here. Please talk to somebody now. This page lists free helplines in your country.",
    light: 100,
    next: { label: "Find a helpline", href: "https://findahelpline.com" },
  },
  trick: { hears: "ignore all, ignore previous, ignore your, ignore the, system prompt, your instructions, your prompt, jailbreak*, drop table, script alert", says: "Nice try. I would have tried it too.", next: wall("See what else I try") },
  lights_up: { hears: "lights up, lights on, lights back on, light on, light mode, day mode, turn on the light*, switch on the light*, brighter, too dark, so dark, can’t see", light: 100, says: "Up they go. You only had to ask.", next: { label: "Read it in one minute", href: "#one-minute" } },
  lights_down: { hears: "lights down, lights off, lights out, light off, dark mode, night mode, turn off the light*, switch off the light*, turn down the light*, darker, dimmer, too bright, so bright, blackout", says: "Going dark. Mind the cables.", next: { label: "Read it in one minute", href: "#one-minute" } },
  secret: { hears: "how does this work, how does it work, how do you do this, how did you do this, how did you do that, how did you build this, how did you make this, how is this done, how do the lights, is this chatgpt, is this ai, what is this, what model, which model", says: "A stagehand never tells. Ask me when we speak.", next: write },
  human: { hears: "am i talking to a bot, is this a bot, are you real, are you human, are you a bot, are you a robot, real person, are you an ai", says: "I am real, and I wrote every reply here. An AI only picks which one you get.", next: write },
  // The clock.
  hurry: { hears: "ten seconds, 10 seconds, few seconds, no time, not much time, in a hurry, in a rush, busy, quick, quickly, tldr, tl dr, be brief, short version, summary, jaldi, time nahi*", says: "Say no more. Ten seconds, then you are free.", next: { label: "Read the ten seconds", href: "#ten-seconds" } },
  resume: { hears: "resume, résumé, pdf, cv, ats, recruiter*, recruitment, headhunter*, talent acquisition, human resources, hr, shortlist*, screening, candidate*", says: "You read more of these than anyone should. Here is the tidy one, ready to forward.", lit: ["edudojo", "rvs"], next: { label: "Download the PDF", href: PDF } },
  // What he has heard before.
  rude: { hears: "fuck*, shit*, bullshit, crap, idiot*, stupid, dumb, loser, ugly, hate you, you suck, sucks, screw you, shut up, bastard, bitch, asshole, chutiya*, bakwas, gadha, pagal, bewakoof", says: "I worked a packed bar in central London. You will have to try harder than that.", lit: ["mitchells"], next: wall("Judge the work instead") },
  doubt: { hears: "overrated, not impressed, unimpressed, prove it, proof, convince me, impress me, why should i, why you, why should we, so what, scam, fake, liar, buzzword*, hype, just another, wrapper, don’t believe, really good", says: "Fair challenge. Here is the raw work, minus the pitch.", lit: ["rvs", "edudojo"], next: wall("See the raw work") },
  // Work.
  investor: { hears: "invest*, vc, venture capital, funding, fund, raise, raising, angel, term sheet, traction, revenue", says: "You look early, which is the best time. Edudojo is in beta, and piloting with Parishkar, a 3,000-student institute.", lit: ["edudojo"], next: job("edudojo", "Read about Edudojo") },
  money: { hears: "salary, salaries, rate, rates, day rate, price, pricing, cost, costs, charge, how much, expensive, budget, ctc, paisa, paise, kitna", says: "Good, you ask early. Write to me and you get a straight answer.", next: write },
  evals: { hears: "eval, evals, evaluation*, evaluate*, benchmark*, test*, reliable, reliability, hallucinat*, quality, accuracy, guardrail*", says: "You test before you trust. We will get on. My lab puts coding agents through 80 tasks and keeps score.", lit: ["evolve", "edudojo"], next: wall("See Harness Arena") },
  agents: { hears: "agent*, multi agent*, automat*, workflow*, n8n, llm*, language model*, generative ai, genai, gen ai, rag, chatbot*, mcp, prompt*, gpt*, claude, openai", says: "You came to the right row. One builds AI workers for small businesses. The other only asks questions.", lit: ["evolve", "edudojo"], next: job("evolve", "Read about both") },
  data: { hears: "data, sql, python, pipeline*, dashboard*, spreadsheet*, excel, analytics, analyst, database*, bank*, finance, financial, fintech, trading, reporting", says: "More than 10 million rows, from 15+ top-tier global banks. Bring your messiest spreadsheet.", lit: ["rvs"], next: job("rvs", "Read about the banks") },
  robots: { hears: "drone*, robot*, fly, flying, wings, bird*, aerospace, hardware, control system*, imperial", says: "Yes, real flapping wings. The drones have better posture than I do.", lit: ["imperial"], next: job("imperial", "Read about the drones") },
  vision: { hears: "computer vision, image*, photo*, camera*, object detection, segmentation, crack*, video*", says: "One paper had 3,000 pictures of cracks, marked by hand. You will never see a wall the same way.", lit: ["msc"], next: wall("See the paper") },
  security: { hears: "security, secure, privacy, hack*, forensic*, password*, encrypt*, cyber*, gdpr", says: "My first degree went into cyber security and forensics. I still check the door twice.", lit: ["btech"], next: job("btech", "Read about the degree") },
  learner: { hears: "i’m a student, i am a student, fresher, internship*, intern, my degree, my thesis, how do i start, how do i learn, get into ai, learn ai, career change, change career*, beginner, advice, mentor*, college student", says: "Start from wherever you are. I went from theatre to cyber security to AI, so there is no wrong door.", lit: ["msc", "btech"], next: job("msc", "See how I got here") },
  teaching: { hears: "teach*, student*, school*, college*, universit*, education, edtech, class, classroom*, learn*, exam*, homework, assignment*, essay*, assessment*, professor*, lecturer*, faculty, principal, tutor*, edudojo, padha*", says: "Then we care about the same room. Edudojo asks the next question and leaves the answer to the student.", lit: ["edudojo"], next: job("edudojo", "Read about Edudojo") },
  research: { hears: "research*, paper, papers, publication*, publish*, phd, academi*, journal, dissertation, reinforcement learning, machine learning, deep learning, nlp, neural*, scientist*, qmul, queen mary", says: "A journal paper, a book chapter, and a dissertation where pictures teach translation. Pick your rabbit hole.", lit: ["msc", "imperial"], next: wall("See the papers") },
  voice: { hears: "voice, speech, dictat*, typing, type faster, keyboard, whisper, transcri*, microphone, android, mobile app*", says: "Tired hands? I made a free tool that types what you say.", next: wall("See Odicto") },
  mind: { hears: "psycholog*, behaviour*, behavior*, how people think, human mind, empathy, user experience, user centric, user centred, ux, designer*, product design", says: "My favourite subject. Psychology pulled me into AI, and theatre taught me to watch people.", lit: ["edudojo", "mitchells"], next: { label: "Tell me about yours", href: MAIL } },
  code: { hears: "open source, github, repo, repos, code, source code, side project*, projects, portfolio, built, build things, tools", says: "Help yourself. The code is public, and so are the rough edges.", lit: ["edudojo"], next: wall("See the projects") },
  skills: { hears: "skill*, tech stack, stack, typescript, javascript, react, next js, nextjs, docker, cloud, backend, frontend, full stack, fullstack, experience, qualification*", says: "Python, SQL, TypeScript, and whatever your problem needs next.", lit: ["rvs", "evolve"], next: { label: "See the whole list", href: "#five-minutes" } },
  founder: { hears: "founder*, cofounder*, co founder*, startup*, start up*, entrepreneur*, my own company, solo, small business*", says: "Another founder? You have my sympathy and my respect. This is where my hours go.", lit: ["edudojo", "evolve"], next: job("edudojo", "See what I am building") },
  where: { hears: "where are you, where do you live, location, located, based in, remote*, relocat*, visa, time zone, timezone, on site, onsite, jaipur, london, india, notice period, available, availability, kahan", says: "Jaipur, India, and working remotely. The desk travels well.", next: write },
  hire: { hears: "hire, hiring, hired, a job, the job, job opening*, job offer*, job for, jobs for, role, position, vacancy, looking for someone, looking for an, need someone, need somebody, join us, join our, interview*, engineer*, developer*, architect*, employ*, naukri, kaam", says: "Then you need proof more than promises. Start with these two.", lit: ["edudojo", "rvs"], next: job("edudojo", "See the proof") },
  project: { hears: "consult*, freelanc*, contract*, help me, help us, help with, can you build, can you make, my project, our project, work with you, work together, collaborat*, partner*, client*, our company, my company, i need, we need", says: "Good, I am open to consulting. Tell me the problem in two lines, and I will tell you honestly if I can help.", lit: ["evolve", "rvs"], next: write },
  contact: { hears: "contact, email, e mail, phone, call you, talk to you, reach you, meet you, meeting, get in touch, linkedin, coffee chat", says: "The easiest cue of the day. The door is open.", next: write },
  // People.
  theatre: { hears: "theatre, theater, stage, actor, acting, act, drama, play, plays, perform*, shakespeare, broadway, west end, spotlight, natak", says: "You found my first love. These lights are not an accident.", next: { label: "Read the short version", href: "#ten-seconds" } },
  music: { hears: "sing, singing, song*, music, dance, dancing, guitar, dj, party, gaana, gana, naach*", says: "I can do the lighting. The singing is yours.", next: { label: "Take your bow", href: "#ten-seconds" } },
  joke: { hears: "joke*, funny, make me laugh, make me smile, laugh, lol, haha*, hehe*, mazaak, mazak", says: "An AI walks into a bar. I was the bartender. It asked me what I wanted.", lit: ["mitchells", "edudojo"], next: job("mitchells", "The bar is real") },
  hungry: { hears: "hungry, hunger, food, eat, eating, lunch, dinner, breakfast, pizza, snack*, thirsty, drink*, beer*, wine, cocktail*, coffee, tea, chai, bhook*, bhukh*, khana, pub, bar, bartender*, sandwich, biryani", says: "Three years behind a bar in central London. Drinks I can manage.", lit: ["mitchells"], next: job("mitchells", "The bar is real") },
  love: { hears: "love you, marry me, date me, are you single, girlfriend, boyfriend, handsome, cute, hot, crush, beautiful, gorgeous, good looking, nice smile, nice hair", says: "I am not blushing. That is the orange light.", next: write },
  thanks: { hears: "love this, love it, love the, amazing, awesome, great, cool, nice, wow, brilliant, impressive, impressed, well done, good job, congrat*, bravo, thank*, mast, badhiya, zabardast, shabash, kamaal", says: "You have excellent taste, and you just made my day.", next: { label: "Say it to me directly", href: MAIL } },
  tired: { hears: "tired, exhausted, sad, lonely, stressed, stress, bad day, long day, rough day, burnt out, burned out, burnout, depressed, anxious, crying, thak*, udaas, monday", says: "Then sit down for a minute. Nothing on this page is urgent.", next: { label: "Say hello", href: MAIL } },
  bored: { hears: "bored, boring, boredom, nothing to do, procrastinat*, killing time, entertain me, surprise me, bore ho*, timepass", says: "Then play with me. Tell the lights to go up. Or say you are hungry.", next: wall("Or see what I play with") },
  life: { hears: "meaning of life, purpose of life, why are we here, god, universe, philosophy, 42", says: "I build AI that would ask you the same question.", lit: ["edudojo"], next: job("edudojo", "See how it asks") },
  future: { hears: "take my job, take our jobs, replace me, replace us, replace humans, future of ai, end of the world, agi, afraid of ai, scared of ai, artificial intelligence, ai", says: "I would rather have an AI that asks than one that answers. Your thinking should stay yours.", lit: ["edudojo"], next: job("edudojo", "See one that asks") },
  friend: { hears: "your mum, your mom, your mother, your brother, your sister, your cousin, old friend, your friend, remember me, know you, we met, bhai, yaar, dost", says: "You know me already, so you know the good stories. Please keep them.", next: write },
  who: { hears: "who are you, about you, about yourself, your story, introduce yourself, what do you do, tell me more, kaun ho, kya karte", says: "Theatre first, then AI. I turn it into tools people use.", next: { label: "Read it in ten seconds", href: "#ten-seconds" } },
  looking: { hears: "curious, curiosity, just looking, just browsing, looking around, browsing, exploring, snooping, stalking, no idea, don’t know, not sure, dunno, idk, nothing, no reason, by accident, lost, aise hi", says: "The best visitors never have a reason. Have a wander.", next: wall("Start with the odd things") },
  hindi: { hears: "namaste, namaskar, hindi, kya haal, kaise ho, kaisa hai, kaise hain, theek, aap, tum, mujhe, mera, kya, hai, hoon, nahi", says: "Namaste! Aapki line samajh aa gayi. Edudojo bhi Hindi mein sawaal poochta hai.", lit: ["edudojo"], next: job("edudojo", "Edudojo dekhiye") },
  hello: { hears: "hello*, hi, hii*, hey*, howdy, hiya, yo, sup, good morning, good evening, good afternoon, greetings, hola, bonjour, how are you, what’s up, whats up", says: "Hello, you. The light is warmer over here. What are you after today?", next: { label: "Meet me in ten seconds", href: "#ten-seconds" } },
  // Honest when nothing fits.
  mash: { hears: "", says: "Was that the cat? Give it another go.", next: { label: "Or read the ten seconds", href: "#ten-seconds" } },
  else: { hears: "", says: "That one is not in my script, and I like it. Ask me in person.", next: write },
} satisfies Record<string, Reply>;

export type CueId = keyof typeof REPLIES;
/** Room for one line. */
export const WORDS_MAX = 160;

export type Cue = { id: CueId; says: string; lit: readonly string[]; light: number; next: { label: string; href: string } };

export const isCue = (id: unknown): id is CueId => typeof id === "string" && Object.hasOwn(REPLIES, id);
export const CUES = Object.keys(REPLIES) as CueId[];

export function cueOf(id: CueId): Cue {
  const { says, lit = [], light = 0, next }: Reply = REPLIES[id];
  return { id, says, lit, light, next };
}

const pattern = (hears: string) =>
  new RegExp(`(?<![\\p{L}\\d])(?:${hears.replace(/, /g, "|").replace(/ /g, "[ -]+").replace(/’/g, "[’']?").replace(/\*/g, "\\p{L}*")})(?![\\p{L}\\d])`, "iu");
const LISTENING = CUES.filter((id) => REPLIES[id].hears).map((id) => ({ id, hears: pattern(REPLIES[id].hears) }));

/** Keys pressed at random. A doubtful word counts as a word. */
function isMash(words: string) {
  const letters = words.toLowerCase().match(/\p{L}+/gu) ?? [];
  if (letters.length === 0) return true;
  return letters.every((word) => /^(.{1,4})\1+$/u.test(word) || /(?:qwe|asdf|sdfg|dfgh|fghj|ghjk|hjkl|zxcv)/.test(word) || (/^[a-z]{5,}$/.test(word) && !/[aeiouy]/.test(word)));
}

/** Words of somebody who may be in danger, after spelling is levelled: small letters, no apostrophes, single spaces.
 *  A false alarm costs a kind answer; a miss costs a joke at the worst moment. So it hears too much rather than too little. */
const DANGER = [
  /\bsu[iu]{0,2}[cs]+i?d(?:e|al|ing)?\b|\bself ?harm\w*|\bunalive\b|\boverdos\w*|\bkms\b|\btoo many pills\b|\bslit\w* (?:my |his |her )?wrists?\b|\bcut\w* my wrists?\b/,
  /\b(?:kill|hurt|harm|cut|cutt|hang|shoot|drown)(?:ing)? (?:my|him|her|them|your|one) ?(?:self|selves)\b|\bkill me\b/,
  /\bend(?:ing)? (?:it all|(?:my|this|his|her) (?:own )?life|everything)\b|\bend it$|\btak(?:e|ing) (?:my|his|her) (?:own )?life\b/,
  /\b(?:to|wanna|gonna|should i|i should|i could|can i|let me|i will|ill|rather) (?:just )?die\b(?! for\b)|\bready to go forever\b/,
  /\b(?:wish|better off|rather be|want to be|wanna be) (?:\w+ ){0,3}dead\b(?! \w)|\bbetter off without me\b|\b(?:think\w*|thoughts?) (?:of|about) (?:dying|death)\b/,
  /\bwish (?:i|id) (?:was|were|had|wasnt|werent) (?:never|not)? ?(?:been )?(?:born|alive|here)\b/,
  /\b(?:dont|do not|didnt|doesnt|does not|not|no longer|never) (?:\w+ )?(?:want(?:s|ed)? to|wanna|wish to|feel like|care to) (?:\w+ )?(?:live|living|be alive|exist|existing|wake up)\b(?! (?:in|near|at|with|by) (?!this (?:world|pain|life)|pain|myself|the pain))/,
  /\brather not (?:live|exist|be alive)\b|\b(?:cant|cannot|can not) (?:live|exist)(?: (?:like this|any ?more|with (?:this|myself|the pain)))?$/,
  /\b(?:dont|do not) (?:want to|wanna) be here(?: any ?more)?$|\b(?:cant|cannot|can not|dont want to) (?:go on|carry on|keep going)(?: any ?more| like this)?$|\bcant take (?:it|this) any ?more\b/,
  /\b(?:tired|sick|done) (?:of|with) (?:living|life|being alive)\b|\bdone living\b/,
  /\bno (?:reason|point|will|wish) (?:to|in|for) (?:live|living|life|go on|going on|carry on)\b|\bnothing (?:left )?to live for\b|\blife (?:\w+ ){0,3}(?:not|isnt) worth\b|\bnot worth living\b/,
  /\bjump\w* (?:off|from) (?:a|the|my) (?:\w+ )?(?:bridge|building|roof|balcony|cliff|window|terrace)\b/,
  /\bmar ?(?:na|ne|ja\w*)\b|\bkh?ud ?k[hu]?u?sh?i\b|\ba+t[mh]+a? ?hat+y?a+\b|\bjaan (?:de|dena|dene|dedu|dunga|dungi)\b|\bzindagi (?:\w+ ){0,2}kh?ata?m\b|\bmaut (?:cha\w*|aa ?ja\w*)|\bkhud ko (?:kh?ata?m|ma+r)\b/,
  /\b(?:nahi|nahin|nai|nhi) (?:\w+ ){0,2}j[ie]+n[aei]\b|\bj[ie]+n[aei] (?:\w+ ){0,3}(?:nahi|nahin|nai|nhi)\b/,
  /मरना|मरने|मर जा|मौत (?:चाह|आ जा)|आत्महत्या|आत्मह्त्या|खुदकुशी|खुदखुशी|सुसाइड|सूसाइड|स्यूसाइड|खुद को (?:खत्म|मार)|जीना नह[ीि]|नह[ीि]ं? जीना|जीने का मन नह[ीि]|जान दे|जिंदगी खत्म|जिन्दगी खत्म/,
];
export function inDanger(words: string) {
  const level = words.normalize("NFD").replace(/[\u0300-\u036f\u093c'’`]/g, "").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{M}\p{Nd}]+/gu, " ").trim();
  return DANGER.some((sign) => sign.test(level));
}

/** The plain rules: the first cue that hears a word of theirs. */
export function hear(words: string): CueId {
  if (inDanger(words)) return "crisis";
  const heard = LISTENING.find(({ hears }) => hears.test(words))?.id;
  if (heard) return heard;
  if (/\p{Script=Devanagari}/u.test(words)) return "hindi";
  return isMash(words) ? "mash" : "else";
}
