"use client";

import * as React from "react";
import { ArrowUpRight, Award, ChevronLeft, ChevronRight, ExternalLink, FileText, Trophy, X } from "lucide-react";
import { CoverFlow, type CoverFlowItem } from "@/components/ui/cover-flow";
import { AetherHero } from "@/components/ui/aether-hero";
import { NearViewport } from "@/components/ui/near-viewport";

/* ------------------------------------------------------------------ */
/*  01 — Competitive Programming                                       */
/* ------------------------------------------------------------------ */

type PlatformCard = {
  name: string;
  logo: string;
  stats: { label: string; value: string }[];
  profileUrl: string;
  accent: string;
};

const PLATFORMS: PlatformCard[] = [
  {
    name: "LeetCode",
    logo: "/assets/platforms/leetcode.png",
    stats: [
      { label: "Contest Rating", value: "1,886" },
      { label: "Achievement", value: "Knight" },
    ],
    profileUrl: "https://leetcode.com/u/diya_vinod_/",
    accent: "#ffa116",
  },
  {
    name: "CodeChef",
    logo: "/assets/platforms/codechef.png",
    stats: [
      { label: "Contest Rating", value: "1,617" },
      { label: "Achievement", value: "3 Star · Division 2" },
    ],
    profileUrl: "https://www.codechef.com/users/kit28aiml018",
    accent: "#d99b66",
  },
  {
    name: "Codolio",
    logo: "/assets/platforms/codolio.png",
    stats: [
      { label: "Questions Solved", value: "1,773" },
      { label: "Active Days", value: "499+" },
    ],
    profileUrl: "https://codolio.com/profile/diya_vinod",
    accent: "#60a5fa",
  },
];

/* ------------------------------------------------------------------ */
/*  02 — Hackathons & Competitions (7 items, no ICPC)                  */
/* ------------------------------------------------------------------ */

type HackathonItem = {
  title: string;
  subtitle: string;
  image: string;
  meta: { label: string; value: string }[];
  description: string;
  rounds?: { name: string; summary: string }[];
  links: { label: string; href: string }[];
};

const HACKATHONS: HackathonItem[] = [
  {
    title: "ChatGPT AI QuizOff 2026 — Devengers",
    subtitle: "Rank 21st · Top 50",
    image: "/assets/achievement-previews/chatgptquizoff.png",
    meta: [
      { label: "Rank", value: "21st" },
      { label: "Participants", value: "3,410" },
      { label: "Countries", value: "34+" },
      { label: "Recognition", value: "Top 50 · Certificate of Achievement · Free .xyz Domain" },
    ],
    description:
      "Secured 21st place in a 10-question AI quiz competition conducted within 10 minutes.",
    links: [],
  },
  {
    title: "Sprintathon 2026 — HireWise AI",
    subtitle: "Team Leader · Finalist",
    image: "/assets/achievement-previews/sprintathon-2026.jpg",
    meta: [
      { label: "Role", value: "Team Leader" },
      { label: "Recognition", value: "Finalist" },
    ],
    description:
      "Led the development of an explainable, bias-aware AI hiring platform featuring resume-to-role matching, fairness auditing, skill-gap analysis, adaptive interview preparation, and recruiter workflows.",
    links: [],
  },
  {
    title: "Buildathon 2026",
    subtitle: "Team Leader · Two Rounds",
    image: "/assets/achievement-previews/buildathon.jpg",
    meta: [
      { label: "Role", value: "Team Leader" },
      { label: "Recognition", value: "Two Rounds" },
    ],
    description: "Built and shipped two full-stack AI platforms across consecutive hackathon rounds:",
    rounds: [
      { name: "Round 1 — EduPortal", summary: "AI-powered education management platform." },
      {
        name: "Round 2 — TalentSync AI",
        summary: "Internal talent discovery and opportunity-matching platform.",
      },
    ],
    links: [
      { label: "EduPortal", href: "https://eduportal-xti9.onrender.com/" },
      { label: "TalentSync AI", href: "https://talentsync-ai-ajyl.onrender.com/" },
    ],
  },
  {
    title: "TNWISE 2026",
    subtitle: "Team Leader · Diya Vinod, Vinitha, Alshifha",
    image: "/assets/achievement-previews/tnwise-2026.jpg",
    meta: [
      { label: "Role", value: "Team Leader" },
      { label: "Team", value: "Diya Vinod, Vinitha, Alshifha" },
    ],
    description:
      "Led a team in transforming a problem statement into a working prototype under a hackathon deadline.",
    links: [],
  },
  {
    title: "DevSpark'25",
    subtitle: "KPR Institute of Engineering and Technology · Team Leader",
    image: "/assets/achievement-previews/devspark-25.jpg",
    meta: [
      { label: "Organizer", value: "KPR Institute of Engineering and Technology" },
      { label: "Role", value: "Team Leader" },
      { label: "Project", value: "Smart Hospital Queue Management System" },
    ],
    description:
      "Led a team in building a technology-based solution focused on improving hospital queue management and the patient experience.",
    links: [],
  },
  {
    title: "East India Blockchain Summit 2.0",
    subtitle: "IIT Kharagpur · Finalist",
    image: "/assets/achievement-previews/east-india-blockchain.jpg",
    meta: [
      { label: "Organizer", value: "IIT Kharagpur" },
      { label: "Role", value: "Team Leader" },
      { label: "Recognition", value: "Finalist" },
      { label: "Project", value: "Emergency & Disaster Relief Stablecoin System" },
    ],
    description:
      "Led the development of a blockchain-based concept exploring digital financial mechanisms for emergency response and disaster relief.",
    links: [],
  },
  {
    title: "TNIMPACT 2026",
    subtitle: "TANCAM · Solo Builder",
    image: "/assets/achievement-previews/tnimpact.jpg",
    meta: [
      { label: "Organizer", value: "TANCAM" },
      { label: "Role", value: "Solo Builder" },
      { label: "Project", value: "Vaidya AI" },
    ],
    description:
      "Independently developed Vaidya AI, a voice-first healthcare assistant focused on making health guidance more accessible through multilingual interaction.",
    links: [
      {
        label: "Vaidya AI",
        href: "https://vaidyaai-frontend.onrender.com/",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  03 — Certifications (17 unified certificates)                      */
/* ------------------------------------------------------------------ */

type CertItem = {
  title: string;
  issuer: string;
  file: string;
  kind: "image" | "pdf";
  accent: string;
};

const CERTIFICATIONS: CertItem[] = [
  {
    title: "Get Started with Python",
    issuer: "Google · Coursera",
    file: "/assets/certificates/GetStartedWithPython.png",
    kind: "image",
    accent: "#4285f4",
  },
  {
    title: "Python Essentials 1 & 2",
    issuer: "Cisco Networking Academy",
    file: "/assets/certificates/PythonEssentials1&2.pdf",
    kind: "pdf",
    accent: "#049fd9",
  },
  {
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    file: "/assets/certificates/FundamentalsofDeepLearning.pdf",
    kind: "pdf",
    accent: "#76b900",
  },
  {
    title: "Deep Learning & Reinforcement Learning",
    issuer: "IBM · Coursera",
    file: "/assets/certificates/DeepLearningAndReinforcementLearning.jpg",
    kind: "image",
    accent: "#0f62fe",
  },
  {
    title: "Problem Solving Through Programming in C",
    issuer: "NPTEL",
    file: "/assets/certificates/Problem Solving Through Programming In C.pdf",
    kind: "pdf",
    accent: "#f59e0b",
  },
  {
    title: "5-Day AI Agents Intensive Course with Google",
    issuer: "Kaggle · Google",
    file: "/assets/certificates/5-Day AI Agents Intensive Course with Google.png",
    kind: "image",
    accent: "#20beff",
  },
  {
    title: "AWS Cloud Quest: Cloud Practitioner",
    issuer: "AWS",
    file: "/assets/certificates/AWSCloudQuest.pdf",
    kind: "pdf",
    accent: "#ff9900",
  },
  {
    title: "Algorithmic Graph Theory and Data Structures",
    issuer: "NPTEL",
    file: "/assets/certificates/AlgorithmicGraphTheoryAndDataStructures.pdf",
    kind: "pdf",
    accent: "#f59e0b",
  },
  {
    title: "Database Management System",
    issuer: "NPTEL",
    file: "/assets/certificates/DataBaseManagementSystem.pdf",
    kind: "pdf",
    accent: "#f59e0b",
  },
  {
    title: "AWS Academy Graduate: Cloud Foundations",
    issuer: "AWS Academy",
    file: "/assets/certificates/AWSAcademyGraduate-CloudFoundations-TrainingBadge.pdf",
    kind: "pdf",
    accent: "#ff9900",
  },
  {
    title: "Programming with Generative AI",
    issuer: "NPTEL",
    file: "/assets/certificates/ProgrammingwithGenerativeAI.pdf",
    kind: "pdf",
    accent: "#f59e0b",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    file: "/assets/certificates/Introduction_to_Modern_AI_certificate_kit28-24bam018-gmail-com_e1816988-0a52-405f-a111-6ad008c97f57.pdf",
    kind: "pdf",
    accent: "#049fd9",
  },
  {
    title: "Apply AI: Analyze Customer Reviews",
    issuer: "Cisco Networking Academy",
    file: "/assets/certificates/Apply_AI-_Analyze_Customer_Reviews_certificate_kit28-24bam018-gmail-com_61f9a1e3-2565-4069-9885-c5b4f3b0590d.pdf",
    kind: "pdf",
    accent: "#049fd9",
  },
  {
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    file: "/assets/certificates/Data_Analytics_Essentials_certificate_kit28-24bam018-gmail-com_68cc0310-432b-45d3-967f-68209337a7b3.pdf",
    kind: "pdf",
    accent: "#049fd9",
  },
  {
    title: "IEEE Certificate of Presentation",
    issuer: "IEEE",
    file: "/assets/certificates/ieee.pdf",
    kind: "pdf",
    accent: "#38bdf8",
  },
  {
    title: "Networking Essentials",
    issuer: "Cisco Networking Academy",
    file: "/assets/certificates/Network_Technician_Career_Path_certificate_kit28-24bam018-gmail-com_37cbbd85-48d8-471d-9c1e-cf437cc5ae73.pdf",
    kind: "pdf",
    accent: "#049fd9",
  },
  {
    title: "Completion Certificate: Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02 – English)",
    issuer: "AWS Training & Certification",
    file: "/assets/certificates/Official Practice Exam_ AWS Certified Cloud Practitioner (CLF-C02 - English).pdf",
    kind: "pdf",
    accent: "#ff9900",
  },
];

function getCertPreviewSrc(cert: CertItem): string {
  if (cert.kind === "image") return encodeURI(cert.file);
  const base = cert.file.replace(/^\/assets\/certificates\//, "").replace(/\.pdf$/i, "");
  return encodeURI(`/assets/certificates/previews/${base}.png`);
}

/* ------------------------------------------------------------------ */
/*  04 — Academic Achievements                                         */
/* ------------------------------------------------------------------ */

const ACADEMIC_ITEMS: CoverFlowItem[] = [
  {
    title: "Department 2nd Rank · CGPA: 9.13 / 10",
    subtitle: "1st Year Academic Excellence Prize",
    src: "/assets/academics/department-rank-2.jpeg",
    fit: "contain",
  },
];

/* ------------------------------------------------------------------ */
/*  Main Recognition & Achievements Section                            */
/* ------------------------------------------------------------------ */

export function RecognitionSection() {
  const [platformIdx, setPlatformIdx] = React.useState(0);
  const [hackathonIdx, setHackathonIdx] = React.useState(0);
  const [certIdx, setCertIdx] = React.useState(0);
  const [activeCertModal, setActiveCertModal] = React.useState<CertItem | null>(null);
  const [activeHackathonModal, setActiveHackathonModal] = React.useState<HackathonItem | null>(null);
  const [activeAcademicModal, setActiveAcademicModal] = React.useState(false);

  const platformsTrackRef = React.useRef<HTMLDivElement | null>(null);
  const hackathonsTrackRef = React.useRef<HTMLDivElement | null>(null);
  const certsTrackRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const syncTrack = (
      el: HTMLDivElement | null,
      count: number,
      setter: React.Dispatch<React.SetStateAction<number>>,
    ) => {
      if (!el || count <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const raw = Math.max(0, Math.min(1, -rect.top / scrollable));
      const p = Math.min(1, raw / 0.84);
      setter(Math.round(p * (count - 1)));
    };

    const onScroll = () => {
      syncTrack(platformsTrackRef.current, PLATFORMS.length, setPlatformIdx);
      syncTrack(hackathonsTrackRef.current, HACKATHONS.length, setHackathonIdx);
      syncTrack(certsTrackRef.current, CERTIFICATIONS.length, setCertIdx);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const platformFlowItems = React.useMemo<CoverFlowItem[]>(
    () =>
      PLATFORMS.map((p) => ({
        title: p.name,
        subtitle: `${p.stats[0].label}: ${p.stats[0].value}`,
        src: p.logo,
        fit: "contain",
      })),
    [],
  );

  const hackathonFlowItems = React.useMemo<CoverFlowItem[]>(
    () =>
      HACKATHONS.map((h) => ({
        title: h.title,
        subtitle: h.subtitle,
        src: h.image,
      })),
    [],
  );

  const certFlowItems = React.useMemo<CoverFlowItem[]>(
    () =>
      CERTIFICATIONS.map((c) => ({
        title: c.title,
        subtitle: c.issuer,
        src: getCertPreviewSrc(c),
        fit: "contain",
      })),
    [],
  );

  const activeHackathon = HACKATHONS[hackathonIdx] ?? HACKATHONS[0];
  const activeCert = CERTIFICATIONS[certIdx] ?? CERTIFICATIONS[0];

  return (
    <section
      aria-labelledby="recognition-heading"
      className="relative w-full bg-[#0a0a0a] px-[clamp(20px,5vw,64px)] py-[clamp(80px,12vh,144px)] text-[#f7f3ee]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-0 h-svh w-full overflow-hidden">
          <NearViewport className="h-full w-full">
            <AetherHero
              title=""
              subtitle=""
              ctaLabel=""
              height="100%"
              dprMax={1.25}
              overlayGradient="linear-gradient(180deg, rgba(10,10,10,0.68) 0%, rgba(10,10,10,0.42) 18%, rgba(10,10,10,0.42) 82%, rgba(10,10,10,0.68) 100%)"
            />
          </NearViewport>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px]">
        <p
          className="text-xs font-bold uppercase tracking-[0.18em] text-[#ff6b6b] sm:text-sm"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          RECOGNITION &amp; ACHIEVEMENTS
        </p>
        <h2
          id="recognition-heading"
          className="mt-3 text-[clamp(1.75rem,3.6vw,3.25rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.02em] text-white"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          MILESTONES ALONG THE WAY.
        </h2>

        {/* 01 — Competitive Programming */}
        <div
          ref={platformsTrackRef}
          className="relative mt-20"
          style={{ height: `${(PLATFORMS.length - 1) * 70 + 100}svh` }}
        >
          <div className="sticky top-0 flex h-svh flex-col justify-center py-6">
            <p
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff6b6b] sm:text-sm"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              01 — COMPETITIVE PROGRAMMING
            </p>
            <h3
              className="mt-2 text-[clamp(1.25rem,2.2vw,2rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.015em] text-white"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              BUILT THROUGH CONSISTENCY. PROVEN THROUGH PROBLEM-SOLVING.
            </h3>

            <div className="mt-4 h-[210px] w-full overflow-hidden rounded-2xl sm:mt-5 sm:h-[clamp(280px,42vh,410px)] sm:rounded-3xl">
              <CoverFlow
                items={platformFlowItems}
                index={platformIdx}
                onIndexChange={setPlatformIdx}
                onSelect={(idx) => {
                  const p = PLATFORMS[idx];
                  if (p?.profileUrl) window.open(p.profileUrl, "_blank", "noopener,noreferrer");
                }}
                wheel={false}
                loop={false}
                showReflection
                stageColor="#0c0e13"
                pageColor="#0a0a0a"
                captionColor="#f7f3ee"
                ariaLabel="Competitive Programming Platforms"
              />
            </div>

            {/* Mobile compact selector + active platform card */}
            <div className="mt-3 md:hidden">
              <div className="mb-2.5 flex items-center gap-2 overflow-x-auto pb-1">
                {PLATFORMS.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setPlatformIdx(idx)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                      idx === platformIdx
                        ? "bg-white text-[#0a0a0a]"
                        : "border border-white/15 bg-white/5 text-[#a3a3a3]"
                    }`}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
              {(() => {
                const p = PLATFORMS[platformIdx] ?? PLATFORMS[0];
                return (
                  <div className="rounded-2xl border border-white/30 bg-white/[0.06] p-4 shadow-[0_18px_40px_-20px_rgba(255,255,255,0.2)]">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={p.logo}
                          alt={p.name}
                          className="h-8 w-8 rounded-lg bg-white/10 object-contain p-1.5"
                        />
                        <h4
                          className="text-base font-bold text-white"
                          style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                          {p.name}
                        </h4>
                      </div>
                      <a
                        href={p.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white"
                        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        <span>Profile</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
                      {p.stats.map((s) => (
                        <div key={s.label}>
                          <p
                            className="text-[11px] uppercase tracking-[0.12em] text-[#888]"
                            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {s.label}
                          </p>
                          <p
                            className="mt-0.5 text-sm font-bold"
                            style={{ color: p.accent, fontFamily: "'Space Grotesk', sans-serif" }}
                          >
                            {s.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="mt-4 hidden gap-4 md:grid md:grid-cols-3">
            {PLATFORMS.map((p, idx) => {
              const isSelected = idx === platformIdx;
              return (
                <div
                  key={p.name}
                  onClick={() => setPlatformIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setPlatformIdx(idx);
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all duration-200 ${
                    isSelected
                      ? "border-white/30 bg-white/[0.06] shadow-[0_18px_40px_-20px_rgba(255,255,255,0.2)]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="h-9 w-9 rounded-lg bg-white/10 object-contain p-1.5"
                      />
                      <h4
                        className="text-lg font-bold text-white"
                        style={{ fontFamily: "'Syne', sans-serif" }}
                      >
                        {p.name}
                      </h4>
                    </div>
                    <a
                      href={p.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-white/15"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      <span>Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
                    {p.stats.map((s) => (
                      <div key={s.label}>
                        <p
                          className="text-[11px] uppercase tracking-[0.12em] text-[#888]"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {s.label}
                        </p>
                        <p
                          className="mt-0.5 text-sm font-bold text-white sm:text-base"
                          style={{ color: isSelected ? p.accent : "#ffffff", fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          {s.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            </div>
          </div>
        </div>

        {/* 02 — Hackathons & Competitions */}
        <div
          ref={hackathonsTrackRef}
          className="relative mt-20"
          style={{ height: `${(HACKATHONS.length - 1) * 65 + 100}svh` }}
        >
          <div className="sticky top-0 flex h-svh flex-col justify-center py-6">
            <p
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff6b6b] sm:text-sm"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              02 — HACKATHONS &amp; COMPETITIONS
            </p>
            <h3
              className="mt-2 text-[clamp(1.25rem,2.2vw,2rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.015em] text-white"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              IDEAS UNDER PRESSURE. SOLUTIONS THAT SPEAK.
            </h3>

            <div className="mt-4 h-[210px] w-full overflow-hidden rounded-2xl sm:mt-5 sm:h-[clamp(270px,40vh,400px)] sm:rounded-3xl">
              <CoverFlow
                items={hackathonFlowItems}
                index={hackathonIdx}
                onIndexChange={setHackathonIdx}
                onSelect={(idx) => setActiveHackathonModal(HACKATHONS[idx] ?? null)}
                wheel={false}
                loop={false}
                showReflection
                stageColor="#0c0e13"
                pageColor="#0a0a0a"
                captionColor="#f7f3ee"
                ariaLabel="Hackathons and Competitions"
              />
            </div>

            <div className="mt-3 max-h-[42svh] overflow-y-auto rounded-2xl border border-white/12 bg-white/[0.03] p-3.5 backdrop-blur-sm sm:mt-4 sm:max-h-none sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-4 w-4 text-[#ff6b6b]" />
                <span
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff6b6b]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {hackathonIdx + 1 < 10 ? `0${hackathonIdx + 1}` : hackathonIdx + 1} / 0{HACKATHONS.length}
                </span>
                <h4
                  className="text-lg font-bold text-white sm:text-xl"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {activeHackathon.title}
                </h4>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHackathonIdx((i) => Math.max(0, i - 1))}
                  disabled={hackathonIdx === 0}
                  aria-label="Previous competition"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setHackathonIdx((i) => Math.min(HACKATHONS.length - 1, i + 1))}
                  disabled={hackathonIdx === HACKATHONS.length - 1}
                  aria-label="Next competition"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {activeHackathon.meta.map((m) => (
                <span
                  key={m.label}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-[#d4d4d4]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span className="font-semibold text-white">{m.label}:</span> {m.value}
                </span>
              ))}
            </div>

            <p
              className="mt-4 text-sm leading-relaxed text-[#cfcfcf] sm:text-base"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {activeHackathon.description}
            </p>

            {activeHackathon.rounds && (
              <ul
                className="mt-3 space-y-1.5 text-sm text-[#d4d4d4]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {activeHackathon.rounds.map((r) => (
                  <li key={r.name} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6b6b]" />
                    <span>
                      <strong className="text-white">{r.name}:</strong> {r.summary}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setActiveHackathonModal(activeHackathon)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span>View Photo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              {activeHackathon.links.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-transform duration-200 hover:-translate-y-0.5 sm:text-sm ${
                    i === 0
                      ? "bg-white text-[#0a0a0a]"
                      : "border border-white/20 bg-white/10 text-white"
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
            </div>
          </div>
        </div>

        {/* 03 — Certifications (Unified 17-item gallery) */}
        <div
          ref={certsTrackRef}
          className="relative mt-20"
          style={{ height: `${(CERTIFICATIONS.length - 1) * 45 + 100}svh` }}
        >
          <div className="sticky top-0 flex h-svh flex-col justify-center py-6">
            <p
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff6b6b] sm:text-sm"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              03 — CERTIFICATIONS
            </p>
            <h3
              className="mt-2 text-[clamp(1.25rem,2.2vw,2rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.015em] text-white"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              ALWAYS LEARNING. ALWAYS EXPLORING.
            </h3>
            <p
              className="mt-2 max-w-[740px] text-[clamp(0.9rem,1.1vw,1rem)] leading-relaxed text-[#888]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Building foundations across programming, artificial intelligence, deep learning, cloud
              computing, and emerging technologies.
            </p>

            <div className="mt-3 h-[210px] w-full overflow-hidden rounded-2xl sm:mt-4 sm:h-[clamp(270px,40vh,400px)] sm:rounded-3xl">
              <CoverFlow
                items={certFlowItems}
                index={certIdx}
                onIndexChange={setCertIdx}
                onSelect={(idx) => setActiveCertModal(CERTIFICATIONS[idx] ?? null)}
                wheel={false}
                loop={false}
                showReflection
                stageColor="#0c0e13"
                pageColor="#0a0a0a"
                captionColor="#f7f3ee"
                ariaLabel="Certifications Gallery"
              />
            </div>

            <div className="mt-3 rounded-2xl border border-white/12 bg-white/[0.03] p-3.5 sm:mt-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff6b6b]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {certIdx + 1 < 10 ? `0${certIdx + 1}` : certIdx + 1} / {CERTIFICATIONS.length} ·{" "}
                  {activeCert.issuer}
                </p>
                <h4
                  className="mt-1 text-base font-bold text-white sm:text-lg"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {activeCert.title}
                </h4>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCertIdx((i) => Math.max(0, i - 1))}
                  disabled={certIdx === 0}
                  aria-label="Previous certificate"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCertIdx((i) => Math.min(CERTIFICATIONS.length - 1, i + 1))}
                  disabled={certIdx === CERTIFICATIONS.length - 1}
                  aria-label="Next certificate"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/15 disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCertModal(activeCert)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0a0a0a] transition-transform hover:-translate-y-0.5 sm:text-sm"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>

            <div className="mt-3 flex flex-nowrap gap-1.5 overflow-x-auto border-t border-white/10 pt-3 pb-1 md:flex-wrap md:overflow-visible md:pt-4 md:pb-0">
              {CERTIFICATIONS.map((c, idx) => (
                <button
                  key={c.title}
                  type="button"
                  onClick={() => setCertIdx(idx)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    idx === certIdx
                      ? "bg-white text-[#0a0a0a]"
                      : "border border-white/10 bg-white/[0.03] text-[#a3a3a3] hover:border-white/25 hover:text-white"
                  }`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1} · {c.title.length > 26 ? `${c.title.slice(0, 26)}…` : c.title}
                </button>
              ))}
            </div>
            </div>
          </div>
        </div>

        {/* 04 — Academic Achievements */}
        <div className="mt-20">
          <p
            className="text-xs font-bold uppercase tracking-[0.16em] text-[#ff6b6b] sm:text-sm"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            04 — ACADEMIC ACHIEVEMENTS
          </p>
          <h3
            className="mt-3 text-[clamp(1.35rem,2.4vw,2.2rem)] font-extrabold uppercase leading-[1.1] tracking-[-0.015em] text-white"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            CONSISTENCY BEHIND THE CURIOSITY.
          </h3>

          <div className="mt-6 h-[240px] w-full overflow-hidden rounded-2xl sm:mt-8 sm:h-[clamp(340px,48vh,460px)] sm:rounded-3xl">
            <CoverFlow
              items={ACADEMIC_ITEMS}
              index={0}
              onSelect={() => setActiveAcademicModal(true)}
              showCaptions={false}
              wheel={false}
              loop={false}
              showReflection
              stageColor="#0c0e13"
              pageColor="#0a0a0a"
              captionColor="#f7f3ee"
              ariaLabel="Academic Achievements"
            />
          </div>

          <div className="mt-6 mx-auto max-w-[520px]">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/30 bg-white/[0.06] p-5">
              <div>
                <p
                  className="text-xs uppercase tracking-[0.14em] text-[#888]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  1st Year Academic Standing
                </p>
                <p
                  className="mt-1 text-xl font-extrabold text-white sm:text-2xl"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Department 2nd Rank · CGPA: 9.13
                </p>
              </div>
              <Award className="h-7 w-7 text-[#ff6b6b]" />
            </div>
          </div>
        </div>
      </div>

      {/* Hackathon Image Lightbox Modal */}
      {activeHackathonModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeHackathonModal.title}
          onClick={() => setActiveHackathonModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#101218] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff6b6b]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {activeHackathonModal.subtitle}
                </p>
                <h4
                  className="text-sm font-bold text-white sm:text-base"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {activeHackathonModal.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveHackathonModal(null)}
                aria-label="Close hackathon photo"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#08090c] p-3 sm:p-5">
              <img
                src={activeHackathonModal.image}
                alt={activeHackathonModal.title}
                className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Certificate Full View Lightbox Modal (supports PDF & Images) */}
      {activeCertModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCertModal.title}
          onClick={() => setActiveCertModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101218] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff6b6b]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {activeCertModal.issuer}
                </p>
                <h4
                  className="text-sm font-bold text-white sm:text-base"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {activeCertModal.title}
                </h4>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={encodeURI(activeCertModal.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  <span>Open File</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCertModal(null)}
                  aria-label="Close certificate preview"
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#08090c] p-3 sm:p-5">
              {activeCertModal.kind === "image" ? (
                <img
                  src={encodeURI(activeCertModal.file)}
                  alt={activeCertModal.title}
                  className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
                />
              ) : (
                <iframe
                  src={encodeURI(activeCertModal.file)}
                  title={activeCertModal.title}
                  className="h-[75vh] w-full rounded-lg border border-white/10 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
      {/* Academic Achievement Lightbox Modal */}
      {activeAcademicModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Department 2nd Rank · CGPA: 9.13 / 10"
          onClick={() => setActiveAcademicModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#101218] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-[#ff6b6b]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  1st Year Academic Excellence Prize
                </p>
                <h4
                  className="text-sm font-bold text-white sm:text-base"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Department 2nd Rank · CGPA: 9.13 / 10
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActiveAcademicModal(false)}
                aria-label="Close academic achievement photo"
                className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-[#08090c] p-3 sm:p-5">
              <img
                src="/assets/academics/department-rank-2.jpeg"
                alt="Department 2nd Rank · CGPA: 9.13 / 10"
                className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default RecognitionSection;
