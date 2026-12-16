export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI' | 'SaaS' | 'PWA' | 'Web Apps';
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  stats: string;
  featured: boolean;
  gradient: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'AI & Prompting' | 'Architecture & Tools' | 'UI/UX';
  level: number;
  iconName: string;
  description: string;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  organization: string;
  description: string;
  skills: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const PORTFOLIO_INFO = {
  name: "Rupesh Bhagwan Ishi",
  title: "AI Web Developer & Digital Architect",
  tagline: "Bridging human creativity and advanced artificial intelligence to engineer next-generation web applications.",
  bio: "I am Rupesh Bhagwan Ishi, an enthusiastic AI Web Developer and Digital Architect specializing in building intelligent, high-performance web applications, SaaS platforms, and progressive web apps. With a deep passion for seamless UI/UX and cutting-edge AI prompt engineering, I transform complex workflows into lightning-fast, intuitive digital experiences.",
  email: "rupeshishi3@gmail.com",
  github: "https://github.com/rupeshishi3-bot",
  githubWebsite: "https://rupeshishi3-bot.github.io/My",
  location: "India",
  status: "Available for Freelance & Collaborative Projects",
};

export const SKILLS: Skill[] = [
  { name: "HTML5 & CSS3", category: "Frontend", level: 95, iconName: "Layout", description: "Semantic markup, modern CSS grid, Flexbox, and advanced animations." },
  { name: "JavaScript (ES6+)", category: "Frontend", level: 92, iconName: "Code", description: "Asynchronous programming, DOM manipulation, and robust app logic." },
  { name: "Responsive Design", category: "Frontend", level: 96, iconName: "Smartphone", description: "Fluid layouts optimized for every screen size and touch device." },
  { name: "UI/UX Architecture", category: "UI/UX", level: 90, iconName: "Palette", description: "User-centered design systems, dark modes, and delightful micro-interactions." },
  { name: "AI Prompt Engineering", category: "AI & Prompting", level: 94, iconName: "Cpu", description: "Crafting structured prompt pipelines, generative agents, and LLM integrations." },
  { name: "Firebase", category: "Architecture & Tools", level: 88, iconName: "Database", description: "Realtime databases, authentication, firestore security rules, and cloud hosting." },
  { name: "GitHub & Version Control", category: "Architecture & Tools", level: 92, iconName: "GitBranch", description: "Git workflows, CI/CD pipelines, and GitHub Pages deployments." },
  { name: "Frontend Architecture", category: "Architecture & Tools", level: 90, iconName: "Layers", description: "Modular component design, scalable state management, and clean codebases." },
  { name: "SaaS Development", category: "Architecture & Tools", level: 89, iconName: "Briefcase", description: "Building scalable software-as-a-service products with monetization & auth readiness." },
  { name: "PWA Development", category: "Frontend", level: 91, iconName: "Globe", description: "Progressive web apps with offline capabilities, service workers, and app manifests." },
  { name: "AI Workflow Design", category: "AI & Prompting", level: 93, iconName: "Workflow", description: "Automating developer pipelines and intelligent content generation systems." }
];

export const PROJECTS: Project[] = [
  {
    id: "toolverse-ai",
    title: "ToolVerse AI",
    tagline: "Comprehensive AI Utility Ecosystem",
    description: "An advanced suite of AI-powered utilities designed to supercharge productivity, code generation, text analysis, and creative asset creation in a single lightning-fast platform.",
    category: "AI",
    tech: ["React", "AI APIs", "Tailwind CSS", "Firebase"],
    githubUrl: "https://github.com/rupeshishi3-bot",
    liveUrl: "https://rupeshishi3-bot.github.io/My",
    stats: "15+ AI Tools Integrated",
    featured: true,
    gradient: "from-cyan-500 to-blue-600"
  },
  {
    id: "ai-tools-platform",
    title: "AI Tools Platform",
    tagline: "Intelligent Generative Suite",
    description: "A centralized command center for generative AI tasks featuring prompt templates, smart assistants, and automated workflow orchestrations.",
    category: "AI",
    tech: ["JavaScript", "Prompt Engineering", "CSS3", "API Gateway"],
    githubUrl: "https://github.com/rupeshishi3-bot",
    liveUrl: "https://rupeshishi3-bot.github.io/My",
    stats: "Lightning Fast API response",
    featured: true,
    gradient: "from-purple-500 to-indigo-600"
  },
  {
    id: "futuristic-portfolio",
    title: "Futuristic Portfolio",
    tagline: "Immersive Cyber-Themed Web Experience",
    description: "A cutting-edge interactive developer portfolio featuring sci-fi HUD elements, smooth scrolling animations, and dynamic atmospheric themes.",
    category: "Web Apps",
    tech: ["HTML5", "Advanced CSS", "Vanilla JS", "Canvas"],
    githubUrl: "https://github.com/rupeshishi3-bot",
    liveUrl: "https://rupeshishi3-bot.github.io/My",
    stats: "100/100 Performance Score",
    featured: true,
    gradient: "from-amber-500 to-rose-600"
  },
  {
    id: "productivity-system",
    title: "Productivity System",
    tagline: "High-Performance PWA Task Hub",
    description: "A robust progressive web application engineered for offline-first task management, intelligent habit tracking, and deep focus sessions.",
    category: "PWA",
    tech: ["PWA", "Service Workers", "IndexedDB", "Tailwind"],
    githubUrl: "https://github.com/rupeshishi3-bot",
    liveUrl: "https://rupeshishi3-bot.github.io/My",
    stats: "Offline Ready PWA",
    featured: true,
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    id: "multi-tool-platform",
    title: "Multi-Tool Platform",
    tagline: "All-in-One Developer & Creator Suite",
    description: "A versatile toolkit providing formatters, encoders, color pickers, markdown editors, and cryptographic utilities for daily engineering efficiency.",
    category: "SaaS",
    tech: ["JavaScript", "HTML/CSS", "Modular Architecture"],
    githubUrl: "https://github.com/rupeshishi3-bot",
    liveUrl: "https://rupeshishi3-bot.github.io/My",
    stats: "25+ Utilities",
    featured: false,
    gradient: "from-violet-500 to-fuchsia-600"
  }
];

export const SERVICES: Service[] = [
  {
    title: "AI-Integrated Web Applications",
    description: "Seamlessly embed cutting-edge AI models, chatbots, automated content generators, and smart workflows into web applications.",
    icon: "Cpu",
    features: ["Custom LLM Prompts", "Real-time AI Responses", "Smart Automation", "API Integration"]
  },
  {
    title: "UI/UX Design & Architecture",
    description: "Design clean, accessible, and breathtaking user interfaces with smooth animations and intuitive user journeys.",
    icon: "Layout",
    features: ["Design Systems", "Dark/Light Modes", "Micro-interactions", "Mobile-first Responsive"]
  },
  {
    title: "SaaS Product Development",
    description: "Turn concepts into fully functional software-as-a-service products with user auth, dashboards, and scalable databases.",
    icon: "Briefcase",
    features: ["Scalable Architecture", "Firebase Integration", "Secure Authentication", "Dashboard UIs"]
  },
  {
    title: "AI Prompt Engineering",
    description: "Optimize prompts and agent instructions to get precise, structured, and production-ready outputs from AI models.",
    icon: "Sparkles",
    features: ["System Prompts", "Few-Shot Training", "Structured JSON Outputs", "Agent Workflows"]
  },
  {
    title: "PWA Development",
    description: "Build Progressive Web Apps that install on home screens, work offline, and deliver native-app experiences on mobile and desktop.",
    icon: "Globe",
    features: ["Offline Support", "Service Workers", "App Manifest", "Fast Caching"]
  },
  {
    title: "Performance Optimization",
    description: "Audit and tune frontend codebases, assets, and rendering pipelines to achieve lightning-fast load times and top SEO ranks.",
    icon: "Zap",
    features: ["Lighthouse Optimization", "Asset Compression", "Smooth 60fps Animations", "Clean Code Refactoring"]
  }
];

export const JOURNEY: JourneyMilestone[] = [
  {
    year: "Present",
    title: "AI Web Developer & Digital Architect",
    organization: "Independent & Open Source",
    description: "Pioneering intelligent web platforms, building ToolVerse AI and advanced SaaS products while perfecting animated character portfolios.",
    skills: ["AI Integration", "React & Vite", "Prompt Engineering", "Full-Stack Architecture"]
  },
  {
    year: "2024 - 2025",
    title: "Advanced Frontend & PWA Specialist",
    organization: "Digital Innovations",
    description: "Engineered high-performance progressive web apps, modular component libraries, and immersive cyber-themed portfolios.",
    skills: ["PWA", "JavaScript", "Tailwind CSS", "UI/UX Design"]
  },
  {
    year: "2022 - 2023",
    title: "Web Developer & UI Designer",
    organization: "Creative Tech Labs",
    description: "Focused on responsive web design, interactive UI elements, JavaScript DOM architectures, and GitHub version control workflows.",
    skills: ["HTML5/CSS3", "JavaScript", "Responsive Design", "Git"]
  },
  {
    year: "2021",
    title: "Beginning the Coding Odyssey",
    organization: "Self-Taught Engineering",
    description: "Discovered the passion for web development, mastering foundational HTML, CSS, and interactive scripting.",
    skills: ["Web Basics", "Problem Solving", "Continuous Learning"]
  }
];
