// Site content, shared by every page. `th` is the line the worm "thinks"
// when it pays attention to that item (shown in the attention box).

export const LINKS = {
  github: 'https://github.com/Benguin25',
  linkedin: 'https://www.linkedin.com/in/benjamin-probert/',
  email: 'mailto:bprobert@uoguelph.ca',
  resume: '/Benjamin_Probert_Resume.pdf',
}

export type Project = {
  title: string
  image: string
  description: string
  tags: string[]
  categories: Array<'ai' | 'web' | 'games'>
  github?: string
  youtube?: string
  live?: string
  download?: string
  th: string
  // Short line for the homepage demo card.
  tagline?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Mario Kart Wii AI',
    image: '/images/mariokart.png',
    description:
      'A reinforcement-learning agent that taught itself to race. Four copies trained for three days, 16,197 races, on 140×75 greyscale frames. It finished 2nd once, thanks to a Bullet Bill.',
    tags: ['Reinforcement learning', 'Computer vision', 'Python'],
    categories: ['ai', 'games'],
    github: 'https://github.com/Benguin25/mario-kart-wii-ai',
    youtube: 'https://youtu.be/WBZlRaRTnds',
    th: '16,197 races. Watch it nearly win.',
    tagline: 'RL agent that taught itself to race',
    featured: true,
  },
  {
    title: 'Reservely',
    image: '/images/reservely.jpg',
    description: 'A lightweight, low-cost reservation system for small restaurants and cafes.',
    tags: ['React', 'Node.js', 'Supabase', 'Founder'],
    categories: ['web'],
    youtube: 'https://youtu.be/USoM37xQ0Oc',
    live: 'https://reservely.ca/for-businesses',
    th: 'The startup. Real restaurants use it.',
    tagline: 'Reservations for small restaurants',
    featured: true,
  },
  {
    title: 'Relay311',
    image: '/images/relay311.png',
    description: 'Voice-first 311 reporting. A natural conversation becomes a structured city service request.',
    tags: ['Next.js', 'TypeScript', 'Vapi', 'Gemini'],
    categories: ['ai', 'web'],
    github: 'https://github.com/coltonalmeida/Relay311',
    youtube: 'https://www.youtube.com/watch?v=Q77brk22QoM',
    th: 'Call in a pothole, get a ticket.',
    tagline: 'Voice agent for city service requests',
    featured: true,
  },
  {
    title: 'Lowkey',
    image: '/images/lowkey.webp',
    description: 'A moving wallpaper app for Windows. 32 live-drawn scenes that can react to your music and mouse, in a download of about 250 KB.',
    tags: ['C++17', 'Direct3D 11', 'HLSL', 'Win32', 'WASAPI'],
    categories: [],
    github: 'https://github.com/Benguin25/lowkey',
    download: 'https://github.com/Benguin25/lowkey/raw/main/download/Lowkey.zip',
    th: 'Your wallpaper heard the beat drop.',
  },
  {
    title: 'NephroRx',
    image: '/images/nephrorx.png',
    description: 'Medication dosing for patients with chronic kidney disease. HackRx 2025.',
    tags: ['React', 'Python', 'Flask', 'OCR'],
    categories: ['ai', 'web'],
    github: 'https://github.com/NephroRx/NephroRx',
    youtube: 'https://youtu.be/Yyc4ZI_9fSk',
    live: 'https://nephrorx.app/',
    th: '3D kidneys from an MRI. At a hackathon.',
    tagline: 'Kidney-safe dosing · HackRx 2025',
  },
  {
    title: 'Ashwood',
    image: '/images/ashwood.png',
    description: 'A severity-ranked emergency department triage platform.',
    tags: ['Next.js', 'Supabase', 'Claude API'],
    categories: ['ai', 'web'],
    github: 'https://github.com/Benguin25/ashwood',
    th: 'Who gets seen first.',
  },
  {
    title: 'Board at Work',
    image: '/images/boardatwork.png',
    description: 'Daily puzzle games disguised as workplace apps.',
    tags: ['Next.js', 'TypeScript', 'Playwright'],
    categories: ['games', 'web'],
    github: 'https://github.com/Benguin25/boardatwork',
    th: 'Looks like a spreadsheet. Is a game.',
  },
  {
    title: 'Bardown Hero',
    image: '/images/bardownhero.png',
    description: 'An arcade-style hockey game built for mobile.',
    tags: ['React Native', 'Expo', 'TypeScript'],
    categories: ['games'],
    github: 'https://github.com/Benguin25/bardown-hero',
    th: 'Top shelf, where mama keeps the cookies.',
  },
  {
    title: 'ClearSite',
    image: '/images/clearsite.png',
    description: 'Property management with asset tracking and maintenance scheduling.',
    tags: ['React', 'Supabase', 'Gemini'],
    categories: ['ai', 'web'],
    github: 'https://github.com/Benguin25/ClearSite',
    live: 'https://clear-site-coral.vercel.app/',
    th: 'Boiler due for service. It knows.',
  },
  {
    title: 'Am I Cooked?',
    image: '/images/amicooked.png',
    description: "Analyzes your life choices and tells you if you're cooked.",
    tags: ['React', 'TypeScript', 'AI'],
    categories: ['ai', 'web'],
    github: 'https://github.com/Benguin25/am-i-cooked',
    youtube: 'https://youtu.be/_i0HK6yL78I',
    live: 'https://am-i-cooked-zeta.vercel.app/',
    th: 'Spoiler: probably.',
  },
  {
    title: 'Codle',
    image: '/images/codle.png',
    description: 'Daily programming challenges, inspired by Wordle.',
    tags: ['React', 'Firebase', 'AI'],
    categories: ['games', 'web'],
    github: 'https://github.com/CodleDev/Codle',
    live: 'https://codle.pages.dev/',
    th: 'Wordle, but it compiles.',
  },
  {
    title: 'MyRoommate',
    image: '/images/myroommate.png',
    description: 'Roommate matching for students.',
    tags: ['React', 'Node.js'],
    categories: ['web'],
    github: 'https://github.com/Benguin25/MyRoommate',
    live: 'https://myroommate.net/',
    th: 'Find someone who does the dishes.',
  },
  {
    title: 'Smart Funds',
    image: '/images/smartFunds.png',
    description: 'A hackathon app for making your money work harder.',
    tags: ['React', 'Node.js', 'Finance'],
    categories: ['web'],
    github: 'https://github.com/JasjeetSingh18/Smart-Funds',
    youtube: 'https://youtu.be/nnPvx1uZrJo',
    th: 'Built in a weekend.',
  },
  {
    title: 'Capitalist FC',
    image: '/images/capitalistFC.png',
    description: 'Build a football empire. A browser management game.',
    tags: ['JavaScript', 'HTML5'],
    categories: ['games'],
    github: 'https://github.com/Benguin25/Capitalist-FC',
    th: 'Buy low, sell your striker high.',
  },
  {
    title: 'Drone Photography',
    image: '/images/dronePhotography.png',
    description: 'A gallery of drone shots from above.',
    tags: ['HTML', 'CSS'],
    categories: ['web'],
    github: 'https://github.com/Benguin25/drone-photography',
    th: 'The world from 120 metres up.',
  },
]

// Homepage demo row, in order.
export const demoTitles = ['Mario Kart Wii AI', 'Relay311', 'Reservely', 'NephroRx']

export type Role = {
  title: string
  company: string
  short: string
  period: string
  shortPeriod: string
  location: string
  image: string
  bullets: string[]
  report?: { href: string; label: string }
  th: string
}

export const techRoles: Role[] = [
  {
    title: 'Software Developer Co-op',
    company: 'Magnet Forensics',
    short: 'Magnet Forensics',
    period: 'Sept – Dec 2026',
    shortPeriod: 'Fall 2026',
    location: 'Waterloo, ON · hybrid',
    image: '/magnet-2026/mission.webp',
    bullets: [
      'Building digital forensics artifacts on the Artifacts team: Chromium browsers, Firefox storage and Windows timestamps.',
      'Researching file formats, writing parsers, and validating results through tests and code review.',
      'Shipping into Magnet AXIOM.',
    ],
    report: { href: '/magnet-2026', label: 'Read the work-term report (draft)' },
    th: 'Turns out a timestamp can mean three different things.',
  },
  {
    title: 'GenAI Engineer Intern',
    company: 'RBC',
    short: 'RBC',
    period: 'June – Aug 2026',
    shortPeriod: 'Summer 2026',
    location: 'Toronto, ON',
    image: '/rbc-2026/team.jpg',
    bullets: [
      'Built the evaluation framework for an internal audit AI agent (faithfulness, groundedness, hallucination rate, retrieval, reproducibility) to support approval for bank-wide release.',
      'Built a risk-reporting agent for a senior executive that pulls web and ORX data to surface emerging AI, fraud and vendor risks.',
      'Automated first-pass risk triage for the AI governance intake form.',
    ],
    report: { href: '/rbc-2026', label: 'Read the work-term report' },
    th: 'Making AI answers you can actually trust.',
  },
  {
    title: 'Spatial Data Associate',
    company: 'Stealth startup (a16z-backed, spatial intelligence)',
    short: 'Stealth startup (a16z)',
    period: 'May – June 2026',
    shortPeriod: 'Spring 2026',
    location: 'Toronto, ON',
    image: '/stealth-2026/river.webp',
    bullets: [
      'Captured high-fidelity 3D scans of objects and places with iPhone LiDAR and photogrammetry.',
      'Built spatial datasets for training Large World Models, for mapping, autonomous-vehicle and world-model customers.',
    ],
    th: '3D-scanning the world, one river at a time.',
  },
]

export const otherWork = [
  { title: 'Lead Coding Instructor', company: 'Code Ninjas', period: 'Summer 2025', image: '/images/codeninjas.png', text: '300+ hours teaching 200+ kids aged 7–14. Led the junior instructors.' },
  { title: 'Brand Ambassador', company: 'Riot Games', period: 'Summer 2025', image: '/images/valorant.jpg', text: 'Worked VCT Masters Toronto 2025, running fan experiences.' },
  { title: 'Sales Intern', company: 'SharpStakes', period: 'Apr 2025 – now', image: '/images/sharpstakes.png', text: 'Sales for an AI sports-betting analytics platform.' },
  { title: 'Camp Counsellor', company: 'Camp Green Acres', period: 'Summer 2024', image: '/images/camp-green-acres.png', text: 'Ran sports and activities for campers of every skill level.', contain: true },
  { title: 'Referee', company: 'Ontario Minor Hockey Association', period: '2019 – now', image: '/images/referee.JPG', text: 'Quick calls under pressure, with coaches yelling.' },
  { title: 'Umpire', company: 'Markham District Baseball Association', period: '2019 – now', image: '/images/umping.jpg', text: 'Balls, strikes and keeping the game fair.' },
]

export const leadership = [
  { title: 'VP Internal Affairs, SOCIS', org: 'University of Guelph', period: '2025 – now', text: 'Runs exec meetings and internal operations for the CS student society.' },
  { title: 'SAS Notetaker', org: 'University of Guelph', period: '2024 – 25', text: 'Shared course notes with students who needed them.' },
  { title: 'Tutoring Club Co-Founder', org: 'Markham District High School', period: '2023 – 24', text: 'Weekly peer tutoring.' },
  { title: 'Athletic Association Secretary', org: 'Markham District High School', period: '2021 – 24', text: 'Records, events and fundraisers.' },
]

export const awards = [
  { title: 'Future Legends Hackathon', period: '2026', text: 'Built Relay311, voice-first 311 reporting.' },
  { title: 'HackRx 2025', period: '2025', text: 'Built NephroRx, kidney-safe medication dosing.' },
  { title: 'Gryph Hacks 2025', period: '2025', text: 'Built Am I Cooked?: 200+ users in two weeks.' },
  { title: 'Ontario Government Grant, $3,000', period: '2025', text: 'Non-dilutive funding for the Reservely MVP.' },
  { title: "Dean's Honours List", period: 'Fall 2024 – now', text: 'Every term. 4.0 GPA, 92.5% average.' },
  { title: 'Canada Hackify Hackathon', period: '2024', text: '3rd place overall.' },
]

export const hobbies = [
  { title: 'Hockey', image: '/images/hockey.JPG', text: 'Played house league up to rep.' },
  { title: 'Baseball', image: '/images/baseball.jpg', text: 'Played for years. Umpire since 2019.' },
  { title: 'Volleyball', image: '/images/volleyball.jpg', text: 'Guelph intramurals.' },
  { title: 'Skiing', image: '/images/skiing.jpg', text: 'With my brothers.' },
  { title: 'Biking', image: '/images/biking.jpg', text: 'Me and my brothers, pre-ride.' },
  { title: 'Water skiing', image: '/images/waterSkiing.jpg', text: 'At the cottage.' },
  { title: 'Badminton', image: '/images/badminton.jpg', text: 'Family games at the cottage.' },
  { title: 'Golf', image: '/images/golf.png', text: 'At a range in Markham.' },
]

export const interests = [
  { title: 'Artificial intelligence', text: 'Machine learning, neural networks and AI apps.' },
  { title: 'Game development', text: 'Interactive experiences and game engines.' },
  { title: 'Embedded systems', text: 'IoT and hardware-software integration.' },
  { title: 'Computer vision', text: 'Image processing and visual AI.' },
]

export const stack = ['Python', 'Java', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Supabase', 'AI/ML', 'Git']

export const writing = [
  { title: 'Fall at Magnet Forensics', kind: 'Co-op work-term report (draft)', period: 'Fall 2026', href: '/magnet-2026', image: '/magnet-2026/office.webp', text: 'Digital forensics, building artifacts, and learning to write reliable software.', th: 'Forensics. What your browser remembers.' },
  { title: 'Summer at RBC', kind: 'Co-op work-term report', period: 'Summer 2026', href: '/rbc-2026', image: '/rbc-2026/team.jpg', text: 'What I built as a GenAI engineer, a day in the life, and what four months at a bank taught me.', th: 'Four months at a bank. Honest notes.' },
]
