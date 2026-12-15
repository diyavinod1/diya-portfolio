import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react"
import {
  Bot,
  BookOpen,
  Brain,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Network,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wrench,
  Workflow,
  Zap,
} from "lucide-react"
import PointCloudIntro from "@/components/PointCloudIntro"
import HelixRibbonHero, { type HelixProject } from "@/components/ui/helix-ribbon-hero"
import { MagicText } from "@/components/ui/magic-text"
import {
  HOVER_PREVIEW_STYLES,
  HoverLink,
  PreviewCard,
  useHoverPreview,
  type PreviewItem,
} from "@/components/ui/hover-preview"
import { WarpCarousel, WARP_CAROUSEL_CARDS, type WarpCard } from "@/components/ui/warp-carousel"
import { type FolderIcon } from "@/components/ui/icon-folder"
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery"
import { type Project as DeckProject } from "@/components/ui/scroll-stacking-cards"
import { type InternshipItem } from "@/components/ui/internship-book"
import { FolderAutoSlider } from "@/components/ui/image-auto-slider"
import { SocialCard } from "@/components/ui/social-card"
import LiquidGlassMusicPlayer from "@/components/ui/liquid-glass-music-player"
import { NearViewport } from "@/components/ui/near-viewport"

const Timeline = lazy(() => import("@/components/ui/timeline"))
const PolaroidLineCarousel = lazy(() => import("@/components/ui/polaroid-line-carousel"))
const HolographicResearchCard = lazy(() => import("@/components/ui/holographic-business-card"))
const RecognitionSection = lazy(() => import("@/components/ui/recognition-section"))
const PinkRiderSection = lazy(() => import("@/components/ui/pink-rider-section"))
const StickerFlood = lazy(() => import("@/components/ui/sticker-flood"))
const ReactiveGlowGrid = lazy(() => import("@/components/ui/reactive-glow-grid"))
const LazyFloatPool = lazy(() => import("@/components/ui/lazy-float-pool"))
const PrismCometPreloader = lazy(() => import("@/components/ui/prism-comet-preloader"))

const PROJECTS: HelixProject[] = [
  { src: "/assets/LIST1/agrobuddy.jpeg", title: "AgroBuddy" },
  { src: "/assets/LIST1/intervue.jpg", title: "Intervue" },
  { src: "/assets/LIST1/jobfit-ai.jpg", title: "JobFit AI" },
  { src: "/assets/LIST1/lookin.jpg", title: "Lookin" },
  { src: "/assets/LIST1/neon-drift.jpg", title: "Neon Drift" },
  { src: "/assets/LIST1/nitro-run.jpg", title: "Nitro Run" },
  { src: "/assets/LIST1/nutritrack.jpg", title: "NutriTrack" },
  { src: "/assets/LIST1/plottwist-ai.jpg", title: "PlotTwist AI" },
  { src: "/assets/LIST1/proveit.jpg", title: "Prove It" },
  { src: "/assets/LIST1/relaunchai.jpg", title: "RelaunchAI" },
  { src: "/assets/LIST1/sevapass.jpg", title: "Seva Pass" },
  { src: "/assets/LIST1/vaidyaai.jpg", title: "VaidyaAI" },
]

const ABOUT_PARAGRAPHS = [
  "I'm Diya Vinod — a Computer Science student specializing in AI & Machine Learning, but more importantly, someone who is endlessly curious about what can be created with technology.",
  "I like taking ideas apart, questioning how things work, and exploring how they could work better.",
  "Whether it's building intelligent systems, experimenting with new technologies, or turning an unconventional idea into a working product, I'm most at home somewhere between imagination and engineering.",
  "I don't want to simply keep up with technology. I want to explore its possibilities and build something meaningful with it.",
]

const APPROACH_CARDS: WarpCard[] = [
  {
    value: "01",
    title: "EXPLORE.",
    lead: "Curiosity is where everything begins.",
    body: "I'm naturally drawn to things I don't fully understand. I enjoy exploring unfamiliar technologies, digging into how systems work, and discovering possibilities beyond what I already know.",
    footer: "DRAG OR CLICK · 01 / 04",
    numeral: WARP_CAROUSEL_CARDS[0].numeral,
    accent: WARP_CAROUSEL_CARDS[0].accent,
    glow: WARP_CAROUSEL_CARDS[0].glow,
    mesh: WARP_CAROUSEL_CARDS[0].mesh,
  },
  {
    value: "02",
    title: "EXPERIMENT.",
    lead: "Ideas mean little until you put them to the test.",
    body: "I learn best by getting my hands dirty. Building prototypes, trying unconventional approaches, breaking things, figuring out why they failed, and iterating until something works.",
    footer: "DRAG OR CLICK · 02 / 04",
    numeral: WARP_CAROUSEL_CARDS[1].numeral,
    accent: WARP_CAROUSEL_CARDS[1].accent,
    glow: WARP_CAROUSEL_CARDS[1].glow,
    mesh: WARP_CAROUSEL_CARDS[1].mesh,
  },
  {
    value: "03",
    title: "ENGINEER.",
    lead: "From an interesting idea to something that actually works.",
    body: "I enjoy bringing different pieces of technology together to solve real problems. Whether it's an intelligent AI system or a complete application, I focus on turning concepts into practical, usable products.",
    footer: "DRAG OR CLICK · 03 / 04",
    numeral: WARP_CAROUSEL_CARDS[2].numeral,
    accent: WARP_CAROUSEL_CARDS[2].accent,
    glow: WARP_CAROUSEL_CARDS[2].glow,
    mesh: WARP_CAROUSEL_CARDS[2].mesh,
  },
  {
    value: "04",
    title: "EVOLVE.",
    lead: "Never getting too comfortable with what I know.",
    body: "Technology never stands still, and neither do I. I continuously challenge myself with harder problems, new concepts and unfamiliar domains, always looking for ways to think better and build better.",
    footer: "DRAG OR CLICK · 04 / 04",
    numeral: WARP_CAROUSEL_CARDS[3].numeral,
    accent: WARP_CAROUSEL_CARDS[3].accent,
    glow: WARP_CAROUSEL_CARDS[3].glow,
    mesh: WARP_CAROUSEL_CARDS[3].mesh,
  },
]

const tile = (
  label: string,
  background: string,
  node: React.ReactNode,
): FolderIcon => ({
  label,
  background,
  node,
})

const SKILL_FOLDERS: { title: string; tags: string[]; icons: FolderIcon[] }[] = [
  {
    title: "Programming Languages",
    tags: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL"],
    icons: [
      tile("Python", "linear-gradient(135deg,#3776ab,#ffd43b)", <Code2 className="h-9 w-9 text-white" />),
      tile("TypeScript", "linear-gradient(135deg,#3178c6,#1e4e8c)", <Braces className="h-9 w-9 text-white" />),
      tile("C++", "linear-gradient(135deg,#00599c,#004482)", <Terminal className="h-9 w-9 text-white" />),
      tile("Java", "linear-gradient(135deg,#f89820,#b07219)", <FileCode2 className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "Frontend Development",
    tags: ["React", "Vite", "Tailwind CSS", "HTML5", "CSS3"],
    icons: [
      tile("React", "linear-gradient(135deg,#087ea4,#00d8ff)", <Layers className="h-9 w-9 text-white" />),
      tile("Vite", "linear-gradient(135deg,#646cff,#bd34fe)", <Zap className="h-9 w-9 text-white" />),
      tile("Tailwind CSS", "linear-gradient(135deg,#0ea5e9,#38bdf8)", <Palette className="h-9 w-9 text-white" />),
      tile("HTML5", "linear-gradient(135deg,#e34f26,#f06529)", <Globe className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "Backend Development",
    tags: ["FastAPI", "Node.js", "Express.js", "Flask", "REST APIs"],
    icons: [
      tile("FastAPI", "linear-gradient(135deg,#009688,#05998b)", <Zap className="h-9 w-9 text-white" />),
      tile("Node.js", "linear-gradient(135deg,#3c873a,#68a063)", <Server className="h-9 w-9 text-white" />),
      tile("Express.js", "linear-gradient(135deg,#2b2b2b,#111111)", <Network className="h-9 w-9 text-white" />),
      tile("Flask", "linear-gradient(135deg,#334155,#0f172a)", <Terminal className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "AI & Generative AI",
    tags: [
      "Natural Language Processing (NLP)",
      "Large Language Models (LLMs)",
      "LLM APIs",
      "Prompt Engineering",
      "LangChain",
      "LangGraph",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Embeddings",
    ],
    icons: [
      tile("Large Language Models (LLMs)", "linear-gradient(135deg,#7c3aed,#a855f7)", <Sparkles className="h-9 w-9 text-white" />),
      tile("AI Agents", "linear-gradient(135deg,#ec4899,#f43f5e)", <Bot className="h-9 w-9 text-white" />),
      tile("LangChain", "linear-gradient(135deg,#10b981,#047857)", <Workflow className="h-9 w-9 text-white" />),
      tile("LangGraph", "linear-gradient(135deg,#06b6d4,#2563eb)", <Network className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "Machine Learning & Data Science",
    tags: [
      "Machine Learning",
      "Deep Learning",
      "Scikit-learn",
      "PyTorch",
      "XGBoost",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "OpenCV",
      "Regression",
      "Statistical Modeling",
      "Data Analysis",
    ],
    icons: [
      tile("PyTorch", "linear-gradient(135deg,#ee4c2c,#ff6f4c)", <Brain className="h-9 w-9 text-white" />),
      tile("Scikit-learn", "linear-gradient(135deg,#f7931e,#3499cd)", <Cpu className="h-9 w-9 text-white" />),
      tile("Pandas", "linear-gradient(135deg,#150458,#4b2aad)", <Layers className="h-9 w-9 text-white" />),
      tile("OpenCV", "linear-gradient(135deg,#059669,#3b82f6)", <Sparkles className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "Databases",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
    icons: [
      tile("PostgreSQL", "linear-gradient(135deg,#336791,#1d3d59)", <Database className="h-9 w-9 text-white" />),
      tile("MongoDB", "linear-gradient(135deg,#47a248,#13aa52)", <HardDrive className="h-9 w-9 text-white" />),
      tile("Supabase", "linear-gradient(135deg,#3ecf8e,#1c7f54)", <Zap className="h-9 w-9 text-white" />),
      tile("MySQL", "linear-gradient(135deg,#00758f,#f29111)", <Database className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "APIs & Automation",
    tags: ["Web Speech API", "Chrome Extensions API", "n8n", "Make"],
    icons: [
      tile("n8n", "linear-gradient(135deg,#ff6d5a,#ea4b71)", <Workflow className="h-9 w-9 text-white" />),
      tile("Make", "linear-gradient(135deg,#6d00cc,#b026ff)", <Zap className="h-9 w-9 text-white" />),
      tile("Chrome Extensions API", "linear-gradient(135deg,#4285f4,#34a853)", <Globe className="h-9 w-9 text-white" />),
      tile("Web Speech API", "linear-gradient(135deg,#0ea5e9,#6366f1)", <Network className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "Tools & Platforms",
    tags: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Cursor",
      "Jupyter Notebook",
      "Google Colab",
      "Vercel",
      "Render",
      "Streamlit",
      "Figma",
    ],
    icons: [
      tile("Git", "linear-gradient(135deg,#f05032,#b91c1c)", <GitBranch className="h-9 w-9 text-white" />),
      tile("Cursor", "linear-gradient(135deg,#1f2937,#030712)", <Terminal className="h-9 w-9 text-white" />),
      tile("Vercel", "linear-gradient(135deg,#262626,#000000)", <Wrench className="h-9 w-9 text-white" />),
      tile("Figma", "linear-gradient(135deg,#a259ff,#f24e1e)", <Palette className="h-9 w-9 text-white" />),
    ],
  },
  {
    title: "Computer Science Fundamentals",
    tags: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "Computer Networks",
      "Database Management Systems",
      "Software Design",
    ],
    icons: [
      tile("Data Structures & Algorithms", "linear-gradient(135deg,#0f766e,#14b8a6)", <BookOpen className="h-9 w-9 text-white" />),
      tile("Operating Systems", "linear-gradient(135deg,#4338ca,#6366f1)", <Cpu className="h-9 w-9 text-white" />),
      tile("Computer Networks", "linear-gradient(135deg,#0369a1,#38bdf8)", <Network className="h-9 w-9 text-white" />),
      tile("Software Design", "linear-gradient(135deg,#be123c,#fb7185)", <Layers className="h-9 w-9 text-white" />),
    ],
  },
]

const BUILT_CATEGORIES: {
  label: string
  heading: string
  subtitle: string
  projects: DeckProject[]
}[] = [
  {
    label: "01 — MAIN PROJECTS",
    heading: "SOLVING PROBLEMS. BUILDING SOLUTIONS.",
    subtitle:
      "These are the projects where I bring together engineering, AI and problem-solving to build applications that serve a purpose.",
    projects: [
      {
        number: "01.",
        name: "VaidyaAI",
        tagline: "Healthcare, made more accessible.",
        summary:
          "A voice-first, multilingual AI healthcare assistant that helps users understand symptoms, assess urgency and discover nearby hospitals. It supports multiple languages and generates structured summaries to help users communicate with healthcare professionals.",
        tech: ["React", "FastAPI", "Python", "NLP", "Speech APIs"],
        links: [
          { label: "Live Demo", href: "https://vaidyaai-frontend.onrender.com/" },
          { label: "GitHub", href: "https://github.com/diyavinod1/VaidyaAI" },
        ],
        image: "/assets/LIST1/vaidyaai.jpg",
        accent: "#2dd4bf",
      },
      {
        number: "02.",
        name: "INTERVUE",
        tagline: "Practice smarter. Interview better.",
        summary:
          "An adaptive AI mock interview platform that creates personalized interviews using a candidate's resume, target role and job description. It evaluates responses, adapts follow-up questions and provides performance feedback to make interview preparation more meaningful.",
        tech: ["React", "TypeScript", "FastAPI", "LangGraph", "LangChain", "OpenRouter", "Supabase"],
        links: [
          { label: "Live Demo", href: "https://intervue-frontend-tgi7.onrender.com/" },
          { label: "GitHub", href: "https://github.com/diyavinod1/INTERVUE" },
        ],
        image: "/assets/LIST1/intervue.jpg",
        accent: "#60a5fa",
      },
      {
        number: "03.",
        name: "SEVA PASS",
        tagline: "Making exemption verification digital and accountable.",
        summary:
          "A digital exemption management and verification platform designed to replace paper-based pass workflows with department-approved digital credentials. It supports document verification, approval workflows, QR-based verification and cryptographically signed credentials.",
        tech: ["Python", "FastAPI", "Supabase", "QR Verification", "Cryptographic Signatures"],
        links: [
          { label: "Live Demo", href: "https://seva-pass-ui.onrender.com/" },
          { label: "GitHub", href: "https://github.com/diyavinod1/SEVA-PASS" },
        ],
        image: "/assets/LIST1/sevapass.jpg",
        accent: "#f59e0b",
      },
      {
        number: "04.",
        name: "LookIn",
        tagline: "DON'T LOG IN. JUST LOOK IN.",
        summary:
          "What if logging into an application was as simple as looking at a camera? LookIn is a passwordless facial authentication system that extracts unique facial features, converts them into 128-dimensional embeddings and matches them during authentication. Register once. Look at the camera. You're in.",
        tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "face-api.js", "JWT", "Cloudinary"],
        links: [
          { label: "GitHub", href: "https://github.com/diyavinod1/LookIn-Passwordless-Face-Auth" },
        ],
        image: "/assets/LIST1/lookin.jpg",
        accent: "#fb923c",
      },
      {
        number: "05.",
        name: "JobFit AI",
        tagline: "Find the fit. Understand the gap.",
        summary:
          "An AI-powered Chrome extension that helps users compare their resumes against job opportunities and understand how closely their skills and experience match the job requirements.",
        tech: ["JavaScript", "Chrome Extensions API", "AI APIs"],
        links: [
          {
            label: "Chrome Web Store",
            href: "https://chromewebstore.google.com/detail/dkodefdamagkhfpdgacgiajbiomncjfl",
          },
        ],
        image: "/assets/LIST1/jobfit-ai.jpg",
        accent: "#818cf8",
      },
      {
        number: "06.",
        name: "AgroBuddy",
        tagline: "Smarter assistance for everyday farming.",
        summary:
          "A multimodal Telegram-based farming assistant that brings agricultural support into a familiar messaging platform. It explores how conversational AI and image-based interactions can make farming guidance more accessible.",
        tech: ["Python", "AI", "Telegram Bot API", "Multimodal Interaction"],
        links: [
          { label: "GitHub", href: "https://github.com/diyavinod1/AgroBuddy" },
        ],
        image: "/assets/LIST1/agrobuddy.jpeg",
        accent: "#4ade80",
      },
      {
        number: "07.",
        name: "ReLaunchAI",
        tagline: "A fresh start for returning professionals.",
        summary:
          "An AI-powered career restart assistant designed to support women returning to the workforce. It helps users explore career possibilities, identify next steps and navigate their return to professional life.",
        tech: ["Python", "FastAPI", "Streamlit", "NLP", "LLM APIs"],
        links: [
          { label: "Live Demo", href: "https://relaunchai.streamlit.app/" },
          { label: "GitHub", href: "https://github.com/diyavinod1/RelaunchAI" },
        ],
        image: "/assets/LIST1/relaunchai.jpg",
        accent: "#a78bfa",
      },
      {
        number: "08.",
        name: "NutriTrack",
        tagline: "Making everyday nutrition easier to manage.",
        summary:
          "An online meal planner and nutrition tracker designed to help users organise their meals and keep track of their nutritional intake.",
        tech: ["Web Development", "Database Management"],
        links: [
          {
            label: "GitHub",
            href: "https://github.com/diyavinod1/Online-Meal-Planner-and-Nutrition-Tracker",
          },
        ],
        image: "/assets/LIST1/nutritrack.jpg",
        accent: "#34d399",
      },
    ],
  },
  {
    label: "02 — ENTERTAINMENT PROJECTS",
    heading: "NOT EVERYTHING HAS TO SOLVE A SERIOUS PROBLEM.",
    subtitle:
      "Some ideas are simply too interesting not to build. This is where creativity meets code, and experimentation becomes the whole point.",
    projects: [
      {
        number: "01.",
        name: "PlotTwist AI",
        tagline: "A few random words. An unexpected story.",
        summary:
          "An AI-powered story generator that transforms random words into unique, unpredictable stories. Users can explore different genres and influence how their stories unfold, while a multi-step generation process plans, writes and refines the final story.",
        tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "OpenRouter", "Supabase", "Zod"],
        links: [
          { label: "Live Demo", href: "https://plottwist-ai.onrender.com/" },
        ],
        image: "/assets/LIST1/plottwist-ai.jpg",
        accent: "#fb7185",
      },
      {
        number: "02.",
        name: "PROVE IT.",
        tagline: "YOUR FRIENDS SAY THEY KNOW YOU. PROVE IT.",
        summary:
          "A friendship quiz platform where users create personalized quizzes, share them through unique links and challenge their friends to prove how well they really know them. Includes scoring and leaderboards to make every challenge more interesting.",
        tech: ["React", "TypeScript", "Vite", "Supabase", "Tailwind CSS"],
        links: [
          { label: "Play Prove It", href: "https://prove-it-one.vercel.app/" },
        ],
        image: "/assets/LIST1/proveit.jpg",
        accent: "#f472b6",
      },
    ],
  },
  {
    label: "03 — GAMES",
    heading: "SOME IDEAS ARE BETTER EXPERIENCED THAN EXPLAINED.",
    subtitle:
      "A collection of interactive games built to explore game mechanics, user interaction, creativity and the fun side of programming.",
    projects: [
      {
        number: "01.",
        name: "NITRO//RUN",
        tagline: "FUEL UP. HIT THE NITRO. DON'T LOOK BACK.",
        summary:
          "An endless highway arcade racing game where players dodge traffic, collect coins and diamonds, manage fuel and activate nitro to survive longer. Features a global leaderboard and controls designed for desktop and mobile play.",
        tech: ["HTML5", "CSS3", "JavaScript", "Supabase", "Web Audio API"],
        links: [
          { label: "Play Game", href: "https://nitro-run.vercel.app/" },
        ],
        image: "/assets/LIST1/nitro-run.jpg",
        accent: "#facc15",
      },
      {
        number: "02.",
        name: "NEON DRIFT",
        tagline: "DODGE. COLLECT. SURVIVE.",
        summary:
          "A 2D arcade survival game where players evade hunter drones, collect energy shards and chase higher scores. Features combo scoring, shields, dash mechanics, survival tracking and a global leaderboard.",
        tech: ["HTML5", "CSS3", "JavaScript", "HTML5 Canvas", "Supabase"],
        links: [
          { label: "Play Game", href: "https://neondrift-indol.vercel.app/" },
        ],
        image: "/assets/LIST1/neon-drift.jpg",
        accent: "#e879f9",
      },
    ],
  },
]

const INTERNSHIPS: InternshipItem[] = [
  {
    index: "01",
    company: "DecodeLabs",
    role: "GENERATIVE AI INTERN",
    meta: "May 20 – June 20, 2026 · Individual Internship · Remote",
    description:
      "Worked on practical Generative AI workflows, exploring how AI models can be guided, applied and evaluated across different use cases.",
    listTitle: "WHAT I WORKED ON",
    bullets: [
      "Prompt engineering and Generative AI workflows",
      "AI-powered image generation",
      "RAG-based document analysis",
      "Multimodal AI experimentation",
      "AI safety testing and evaluation",
    ],
    focusArea: "Generative AI",
    logo: "/assets/internships/decodelabs.jpeg",
    certificate: "/assets/internships/certificates/decodelabs.jpg",
    accent: "#38bdf8",
  },
  {
    index: "02",
    company: "QSkill",
    role: "AI / ML INTERN",
    meta: "June 1 – July 1, 2026 · Individual Internship",
    description:
      "Worked across practical Machine Learning workflows, applying data analysis and predictive modelling techniques to turn concepts into working experiments.",
    listTitle: "WHAT I WORKED ON",
    bullets: [
      "Machine Learning applications",
      "Data analysis and preprocessing",
      "Predictive modelling",
      "Practical AI experiments",
    ],
    focusArea: "Artificial Intelligence & Machine Learning",
    logo: "/assets/internships/qskill.png",
    certificate: "/assets/internships/certificates/qskill.jpg",
    accent: "#a78bfa",
  },
  {
    index: "03",
    company: "ServiceNow",
    role: "VIRTUAL INTERNSHIP PROGRAM",
    meta: "July 2026 · Individual Programme",
    description:
      "Explored the ServiceNow ecosystem, combining platform administration and workflow automation with an introduction to Agentic AI concepts.",
    listTitle: "WHAT I EXPLORED",
    bullets: [
      "Agentic AI concepts",
      "ServiceNow administration",
      "Workflow automation",
      "Automated Testing Framework (ATF)",
      "Reports and platform testing",
      "Certified System Administrator (CSA) preparation",
    ],
    focusArea: "ServiceNow · AI · Workflow Automation",
    logo: "/assets/internships/servicenow.png",
    certificate: "/assets/internships/certificates/servicenow.jpg",
    accent: "#62d84e",
  },
  {
    index: "04",
    company: "Deloitte",
    role: "TECHNOLOGY JOB SIMULATION",
    meta: "Deloitte · Virtual Experience",
    description:
      "Explored real-world technology and consulting scenarios through a structured job simulation, gaining practical exposure to professional problem-solving and technology-driven workflows.",
    listTitle: "WHAT I EXPLORED",
    bullets: [
      "Technology-based problem-solving",
      "Practical workplace scenarios",
      "Analytical thinking and decision-making",
      "Applying technical concepts to business challenges",
    ],
    focusArea: "Technology · Problem-Solving · Consulting",
    logo: "/assets/internships/deloitte.png",
    certificate: "/assets/internships/certificates/Deloitte.jpg",
    accent: "#86bc25",
  },
]

export default function App() {
  const [showPortfolio, setShowPortfolio] = useState(false)
  const [introDone, setIntroDone] = useState(false)
  const [activeFolderIdx, setActiveFolderIdx] = useState(0)
  const [folderProgress, setFolderProgress] = useState(0)
  const toolsRef = useRef<HTMLElement | null>(null)

  const [approachIndex, setApproachIndex] = useState(0)
  const approachRef = useRef<HTMLElement | null>(null)

  const [activeInternshipIdx, setActiveInternshipIdx] = useState(0)
  const internshipsRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!showPortfolio) return
    let rafId = 0
    const updateScroll = () => {
      rafId = 0
      const vh = window.innerHeight
      const approachEl = approachRef.current
      if (approachEl) {
        const rect = approachEl.getBoundingClientRect()
        if (rect.bottom >= 0 && rect.top <= vh) {
          const scrollable = approachEl.offsetHeight - vh
          if (scrollable > 0) {
            const raw = Math.max(0, Math.min(1, -rect.top / scrollable))
            let nextIdx = 0
            if (raw >= 0.7) nextIdx = 3
            else if (raw >= 0.45) nextIdx = 2
            else if (raw >= 0.2) nextIdx = 1
            setApproachIndex((prev) => (prev === nextIdx ? prev : nextIdx))
          }
        }
      }
      const el = toolsRef.current
      if (el) {
        const rect = el.getBoundingClientRect()
        if (rect.bottom >= 0 && rect.top <= vh) {
          const scrollable = el.offsetHeight - vh
          if (scrollable > 0) {
            const raw = Math.max(0, Math.min(1, -rect.top / scrollable))
            const p = Math.min(1, raw / 0.84)
            const continuous = p * (SKILL_FOLDERS.length - 1)
            setFolderProgress(continuous)
            const nextFolder = Math.min(SKILL_FOLDERS.length - 1, Math.round(continuous))
            setActiveFolderIdx((prev) => (prev === nextFolder ? prev : nextFolder))
          }
        }
      }
    }
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    updateScroll()
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [showPortfolio])

  const previewItems = useMemo<Record<string, PreviewItem>>(
    () => ({
      diya: {
        image: "/assets/diya_word.jpeg",
        title: "Diya Vinod",
        subtitle: "AI & Machine Learning · Builder",
      },
    }),
    [],
  )

  const {
    activePreview,
    position,
    isVisible,
    cardRef,
    handleHoverStart,
    handleHoverMove,
    handleHoverEnd,
  } = useHoverPreview(previewItems)

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#0f110d" }}>
      {showPortfolio && (
        <main style={{ width: "100%", overflowAnchor: "none" }}>
          <HelixRibbonHero
            greeting="Hey, I'm"
            name="Diya Vinod"
            projects={PROJECTS}
            screens={3}
          />

          <style>{HOVER_PREVIEW_STYLES}</style>
          <section className="hover-preview-container" aria-labelledby="about-heading">
            <div className="ambient-glow" />
            <div className="relative z-10 w-full max-w-[900px] text-[#e5e5e5]">
              <h2
                id="about-heading"
                className="mb-10 text-[clamp(1rem,1.4vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-[#ff6b6b]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                SO, WHO&apos;S BEHIND THE BUILDS?
              </h2>

              <div className="space-y-8 text-[#d4d4d4]">
                {ABOUT_PARAGRAPHS.map((para, idx) => (
                  <MagicText
                    key={idx}
                    text={para}
                    highlightPhrase={idx === 0 ? "Diya Vinod" : undefined}
                    renderHighlight={
                      idx === 0
                        ? (phrase) => (
                            <HoverLink
                              previewKey="diya"
                              onHoverStart={handleHoverStart}
                              onHoverMove={handleHoverMove}
                              onHoverEnd={handleHoverEnd}
                            >
                              {phrase}
                            </HoverLink>
                          )
                        : undefined
                    }
                  />
                ))}
              </div>
            </div>

            <PreviewCard
              data={activePreview}
              position={position}
              isVisible={isVisible}
              cardRef={cardRef}
            />
          </section>

          <section
            ref={approachRef}
            aria-labelledby="approach-heading"
            className="relative w-full bg-[#0a0a0a] text-[#f7f3ee]"
            style={{ height: `${(APPROACH_CARDS.length + 1) * 105}svh` }}
          >
            <div className="sticky top-0 flex h-svh w-full flex-col justify-center px-[clamp(20px,5vw,64px)] py-[clamp(28px,4vh,56px)]">
              <div className="mx-auto w-full max-w-[1100px]">
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    id="approach-heading"
                    className="text-[clamp(1.6rem,3.2vw,2.9rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    CURIOUS ABOUT EVERYTHING.
                    <br />
                    OBSESSED WITH MAKING THINGS WORK.
                  </h2>
                  <span
                    className="shrink-0 text-sm font-medium tracking-[0.14em] text-[#888]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {String(approachIndex + 1).padStart(2, "0")} /{" "}
                    {String(APPROACH_CARDS.length).padStart(2, "0")}
                  </span>
                </div>
                <p
                  className="mt-3 text-[clamp(0.95rem,1.3vw,1.15rem)] text-[#888]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  My approach to learning, thinking and building.
                </p>

                <div className="mt-6 h-[clamp(360px,52vh,540px)] w-full overflow-hidden rounded-2xl">
                  <WarpCarousel
                    cards={APPROACH_CARDS}
                    index={approachIndex}
                    onIndexChange={setApproachIndex}
                    autoplay={false}
                    background="#0a0a0a"
                    step={1}
                    ariaLabel="My approach to learning, thinking and building"
                  />
                </div>

                <p
                  className="mt-6 text-center text-[clamp(1.1rem,2vw,1.65rem)] font-bold uppercase tracking-[0.14em] text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  THAT&apos;S HOW I BUILD.
                </p>
              </div>
            </div>
          </section>

          <section
            ref={toolsRef}
            aria-labelledby="tools-heading"
            className="relative w-full text-[#f7f3ee]"
            style={{
              height: `${SKILL_FOLDERS.length * 85}vh`,
              backgroundColor: "#0d0d0d",
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,.04) 0 1px, transparent 1.4px)",
              backgroundSize: "20px 13px",
              backgroundPosition: "-6px -1px",
            }}
          >
            <div className="sticky top-0 flex h-screen w-full flex-col justify-between px-[clamp(20px,5vw,64px)] py-[clamp(36px,6vh,72px)]">
              <div className="mx-auto w-full max-w-[1100px]">
                <div className="flex items-baseline justify-between gap-4">
                  <h2
                    id="tools-heading"
                    className="text-[clamp(1.6rem,3.4vw,3rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-white"
                    style={{ fontFamily: "'Syne', sans-serif" }}
                  >
                    THE TOOLS I BUILD WITH.
                  </h2>
                  <span
                    className="shrink-0 text-sm font-medium tracking-[0.14em] text-[#888]"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {String(activeFolderIdx + 1).padStart(2, "0")} /{" "}
                    {String(SKILL_FOLDERS.length).padStart(2, "0")}
                  </span>
                </div>
                <p
                  className="mt-3 max-w-[680px] text-[clamp(0.95rem,1.25vw,1.15rem)] leading-relaxed text-[#888]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Different technologies, different possibilities. Here&apos;s the collection of
                  languages, frameworks, libraries and tools I use to bring ideas to life.
                </p>
              </div>

              <div className="mx-auto flex w-full max-w-[1280px] flex-1 items-center justify-center overflow-hidden">
                <FolderAutoSlider
                  folders={SKILL_FOLDERS}
                  progress={folderProgress}
                />
              </div>
            </div>
          </section>

          <section
            aria-labelledby="built-heading"
            className="relative w-full pt-[clamp(72px,9vw,136px)] text-[#f7f3ee]"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              <div className="sticky top-0 h-svh w-full overflow-hidden">
                <NearViewport className="h-full w-full">
                  <Suspense fallback={null}>
                    <ReactiveGlowGrid className="h-full w-full" maxDpr={1.25} />
                  </Suspense>
                </NearViewport>
              </div>
            </div>

            <div className="relative z-10">
              <div className="mx-auto max-w-[1320px] px-[clamp(20px,5vw,64px)] pb-8">
                <h2
                  id="built-heading"
                  className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  THINGS I&apos;VE BUILT.
                </h2>
                <p
                  className="mt-4 max-w-[680px] text-[clamp(1rem,1.35vw,1.2rem)] leading-relaxed text-[#888]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Ideas, experiments and solutions brought to life.
                </p>
              </div>

              {BUILT_CATEGORIES.map((cat) => {
              const items: ArcItem[] = cat.projects.map((p) => ({
                title: p.number ? `${p.number} ${p.name}` : p.name,
                caption: p.tagline ? `${p.tagline} — ${p.summary}` : p.summary,
                href: p.links?.[0]?.href ?? p.url,
                tech: p.tech,
                links: p.links,
                accent: p.accent,
                image:
                  p.image ??
                  `data:image/svg+xml,${encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#141418"/><stop offset="55%" stop-color="#1a1d26"/><stop offset="100%" stop-color="${p.accent}" stop-opacity="0.45"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="920" cy="200" r="240" fill="${p.accent}" fill-opacity="0.22"/><circle cx="280" cy="600" r="220" fill="${p.accent}" fill-opacity="0.14"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#f3ede4" font-family="sans-serif" font-weight="700" font-size="68" letter-spacing="4">${p.name}</text></svg>`,
                  )}`,
              }))
              return (
                <div key={cat.label} className="mt-20">
                  <div className="mx-auto max-w-[1320px] px-[clamp(20px,5vw,64px)] pb-4">
                    <p
                      className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff6b6b] sm:text-sm"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {cat.label}
                    </p>
                    <h3
                      className="mt-3 text-[clamp(1.35rem,2.4vw,2.25rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.015em] text-white"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      {cat.heading}
                    </h3>
                    <p
                      className="mt-3 max-w-[680px] text-[clamp(0.95rem,1.2vw,1.1rem)] leading-relaxed text-[#888]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {cat.subtitle}
                    </p>
                  </div>

                  <ArcGallery
                    items={items}
                    curve={1}
                    split={1}
                    parallax={1}
                    ratio={1.5}
                    accent="#f3ede4"
                    ink="rgba(243,237,228,0.7)"
                    titleWeight={600}
                    captionWeight={400}
                    cursor={
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f3ede4] text-[12px] font-semibold text-[#0a0a0a] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.7)]">
                        View
                      </span>
                    }
                  />
                </div>
              )
            })}
            </div>

          </section>

          <section
            aria-labelledby="journey-heading"
            className="relative w-full bg-[#0a0a0a] pt-[clamp(64px,8vw,120px)] text-[#f7f3ee]"
          >
            <div className="mx-auto max-w-[1320px] px-[clamp(20px,5vw,64px)] pb-10">
              <h2
                id="journey-heading"
                className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                THE JOURNEY
              </h2>
              <p
                className="mt-4 max-w-[680px] text-[clamp(1rem,1.35vw,1.2rem)] italic leading-relaxed text-[#888]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Every builder starts somewhere. Here&apos;s where my journey began.
              </p>
            </div>

            <Suspense fallback={<div style={{ height: "100vh" }} />}>
              <Timeline
                title="The Journey"
                periodLabel="2022 — 2026"
                backgroundColor="#0a0a0a"
                textColor="#ffffff"
                mutedTextColor="#a1a1aa"
                activeColor="#ff5f00"
                imageUrl="/assets/diya-journey.png"
                imageAlt="Portrait of Diya Vinod"
                duration={1.4}
              />
            </Suspense>

            <div className="mx-auto max-w-[900px] px-[clamp(20px,5vw,64px)] py-[clamp(64px,10vh,120px)] text-center">
              <p
                className="text-[clamp(1.1rem,1.6vw,1.5rem)] italic text-[#f0e5c8]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                And this journey is still unfolding.
              </p>
            </div>
          </section>

          <div className="relative w-full bg-[#03030b]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              <div className="sticky top-0 h-svh w-full overflow-hidden">
                <NearViewport className="h-full w-full">
                  <Suspense fallback={null}>
                    <PrismCometPreloader
                      loop
                      word=""
                      caption=""
                      showHint={false}
                      hud={false}
                      grid={false}
                      height="100svh"
                      className="pointer-events-none"
                    />
                  </Suspense>
                </NearViewport>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,10,10,0.6) 0%, rgba(3,3,11,0.34) 18%, rgba(3,3,11,0.34) 82%, rgba(10,10,10,0.65) 100%)",
                  }}
                />
              </div>
            </div>

            <section
              ref={internshipsRef}
              aria-labelledby="experience-heading"
              className="relative z-10 w-full text-[#f7f3ee]"
              style={{ height: `${(INTERNSHIPS.length + 1) * 100}vh` }}
            >
              <div className="sticky top-0 h-screen w-full overflow-hidden text-white">
                <div className="relative z-10 flex h-full w-full flex-col justify-between gap-2 px-[clamp(20px,5vw,64px)] py-[clamp(14px,2.2vh,28px)]">
                  <div className="mx-auto w-full max-w-[1120px]">
                    <div className="flex items-baseline justify-between gap-4">
                      <p
                        className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff6b6b] sm:text-sm"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        EXPERIENCE &amp; INTERNSHIPS
                      </p>
                      <span
                        className="text-sm font-medium tracking-[0.14em] text-[#a1a1aa]"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        {String(activeInternshipIdx + 1).padStart(2, "0")} /{" "}
                        {String(INTERNSHIPS.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h2
                      id="experience-heading"
                      className="mt-2 text-[clamp(1.35rem,2.6vw,2.35rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-white"
                      style={{ fontFamily: "'Syne', sans-serif" }}
                    >
                      Learning beyond the classroom. Exploring technology through hands-on experience.
                    </h2>
                    <p
                      className="mt-2 max-w-[740px] text-[clamp(0.875rem,1.15vw,1.05rem)] text-[#cbd5e1]"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      A glimpse into the roles, experiments and practical experiences that have shaped my
                      journey in AI, Machine Learning and software development.
                    </p>
                  </div>

                  <div className="flex min-h-0 flex-1 items-center justify-center overflow-visible">
                    <Suspense fallback={null}>
                      <PolaroidLineCarousel
                        internshipItems={INTERNSHIPS}
                        scrollContainerRef={internshipsRef}
                        onChange={setActiveInternshipIdx}
                        height="100%"
                        cardWidth={450}
                        sag={18}
                        swing={1}
                        autoplay={0}
                      />
                    </Suspense>
                  </div>
                </div>
              </div>
            </section>

            <section className="relative z-10 w-full overflow-hidden px-[clamp(20px,5vw,64px)] py-[clamp(72px,12vh,140px)] text-center text-[#f7f3ee]">
              <div className="mx-auto max-w-[820px]">
                <h3
                  className="text-[clamp(1.5rem,3vw,2.6rem)] font-extrabold uppercase tracking-[-0.02em] text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  EVERY EXPERIENCE ADDS A NEW PERSPECTIVE.
                </h3>
                <p
                  className="mt-5 text-[clamp(1rem,1.35vw,1.25rem)] leading-relaxed text-[#cbd5e1]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  From experimenting with Generative AI to applying Machine Learning and exploring
                  enterprise automation, each experience has expanded the way I approach technology and
                  problem-solving.
                </p>
              </div>
            </section>
          </div>

          <section
            aria-labelledby="research-heading"
            className="relative w-full overflow-hidden bg-[#041421] px-[clamp(20px,5vw,64px)] py-[clamp(80px,12vh,144px)] text-[#f7f3ee]"
          >
            <div aria-hidden="true" className="absolute inset-0 z-0">
              <NearViewport className="h-full w-full">
                <Suspense fallback={null}>
                  <LazyFloatPool
                    height="100%"
                    resolution={256}
                    interactive
                    touch="scroll"
                    className="h-full w-full"
                  />
                </Suspense>
              </NearViewport>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,10,0.68) 0%, rgba(4,20,33,0.38) 22%, rgba(4,20,33,0.34) 78%, rgba(10,10,10,0.72) 100%)",
                }}
              />
            </div>

            <div className="pointer-events-none relative z-10 mx-auto flex max-w-[1120px] flex-col items-center">
              <div className="w-full text-center">
                <p
                  className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:text-sm"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  RESEARCH &amp; PUBLICATIONS
                </p>
                <h2
                  id="research-heading"
                  className="mx-auto mt-3 max-w-[780px] text-[clamp(1.65rem,3.2vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.7)]"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Exploring how AI can help us understand and solve real-world challenges.
                </h2>
              </div>

              <div className="pointer-events-auto mt-14 flex w-full justify-center">
                <Suspense fallback={null}>
                  <HolographicResearchCard effect="aurora" intensity={0.5} />
                </Suspense>
              </div>

              <p
                className="mt-14 max-w-[740px] text-center text-[clamp(0.95rem,1.25vw,1.15rem)] leading-relaxed text-cyan-50/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Beyond building intelligent systems, I&apos;m interested in exploring how research
                can turn complex real-world challenges into meaningful technological solutions.
              </p>
            </div>
          </section>

          <Suspense fallback={null}>
            <RecognitionSection />
          </Suspense>
          <Suspense fallback={null}>
            <PinkRiderSection />
          </Suspense>

          <section
            aria-labelledby="connect-heading"
            className="relative w-full bg-[#0a0a0a] px-[clamp(20px,5vw,64px)] py-[clamp(80px,12vh,144px)] text-[#f7f3ee]"
          >
            <div className="mx-auto max-w-[1120px]">
              <p
                className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff6b6b] sm:text-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                LET&apos;S CONNECT
              </p>
              <h2
                id="connect-heading"
                className="mt-3 text-[clamp(1.75rem,3.6vw,3.25rem)] font-extrabold leading-[1.1] tracking-[-0.02em] text-white"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Something on your mind? Let&apos;s make it happen.
              </h2>
              <p
                className="mt-4 max-w-[700px] text-[clamp(1rem,1.35vw,1.2rem)] leading-relaxed text-[#9ca3af]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                A great idea, an exciting opportunity, or simply a conversation — I&apos;m always up
                for something new.
              </p>

              <p
                className="mt-14 text-xs font-bold uppercase tracking-[0.2em] text-[#f0e5c8] sm:text-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                REACH ME
              </p>

              <div className="mt-6 grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <SocialCard
                  name="Email"
                  subtitle="dhiyavinodarrived@gmail.com"
                  gradient="bg-gradient-to-br from-[#ff6b6b] to-[#c92a49]"
                  onClick={() => {
                    window.location.href = "mailto:dhiyavinodarrived@gmail.com"
                  }}
                  largeLogo={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  }
                  smallLogo={
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  }
                />

                <SocialCard
                  name="LinkedIn"
                  subtitle="linkedin.com/in/diyavinod1"
                  gradient="bg-gradient-to-br from-[#0ea5e9] to-[#004182]"
                  onClick={() =>
                    window.open(
                      "https://www.linkedin.com/in/diyavinod1/",
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                  largeLogo={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  }
                  smallLogo={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  }
                />

                <SocialCard
                  name="GitHub"
                  subtitle="github.com/diyavinod1"
                  gradient="bg-gradient-to-br from-neutral-800 to-neutral-950"
                  onClick={() =>
                    window.open("https://github.com/diyavinod1", "_blank", "noopener,noreferrer")
                  }
                  largeLogo={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.1 4.6 18 4.9 18 4.9c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                    </svg>
                  }
                  smallLogo={
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.1 4.6 18 4.9 18 4.9c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
                    </svg>
                  }
                />
              </div>
            </div>
          </section>

          <section
            aria-label="Interactive sticker flood"
            className="relative h-svh w-full overflow-hidden bg-[#E4DEFF] text-[#16121f]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <div className="pointer-events-none absolute inset-x-0 top-[18svh] z-10 flex justify-center px-[5vw] text-center">
              <h2 className="pb-4 text-[clamp(2.75rem,8.5vw,8.5rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
                Let&apos;s Make
                <br />
                <span className="text-[#16121f]/45">Something Fun.</span>
              </h2>
            </div>
            <NearViewport className="h-full w-full">
              <Suspense fallback={null}>
                <StickerFlood
                  look="stickers"
                  stickers={[
                    "butterfly",
                    "teddy",
                    "strawberry",
                    "cloud",
                    "moon",
                    "disco",
                    "bow",
                    "evileye",
                    "cupcake",
                    "smiley",
                    "cherry",
                    "sparkle",
                    "ghost",
                    "star",
                  ]}
                  fill={0.3}
                  size={0.085}
                  className="relative"
                />
              </Suspense>
            </NearViewport>
          </section>
        </main>
      )}
      {!introDone && (
        <PointCloudIntro
          onScatterStart={() => setShowPortfolio(true)}
          onScatterComplete={() => setIntroDone(true)}
        />
      )}
      <LiquidGlassMusicPlayer />
    </div>
  )
}
