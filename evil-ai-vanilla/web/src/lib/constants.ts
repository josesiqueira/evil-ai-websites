import { TeamMember, NewsItem, StatItem } from "@/types";

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Prof. Henri Pirkkalainen",
    role: "PI",
    faculty: "Faculty of Management and Business",
    profileUrl: "https://www.tuni.fi/en/people/henri-pirkkalainen",
  },
  {
    name: "Prof. Pekka Abrahamsson",
    role: "Co-lead",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/pekka-abrahamsson",
  },
  {
    name: "Assoc. Prof. Johanna Virkki",
    role: "Co-lead",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/johanna-virkki",
  },
  {
    name: "Dr. Henri Jalo",
    role: "Researcher",
    faculty: "Faculty of Management and Business",
    profileUrl: "https://www.tuni.fi/en/people/henri-jalo",
  },
  {
    name: "Dr. Kai-Kristian Kemell",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/kai-kristian-kemell",
  },
  {
    name: "Dr. Asif Shaikh",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/asif-shaikh",
  },
  {
    name: "Dr. Givemore Muchenje",
    role: "Researcher",
    faculty: "Faculty of Management and Business",
    profileUrl: "https://www.tuni.fi/en/people/givemore-muchenje",
  },
  {
    name: "Dr. Muhammad Waseem",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/muhammad-waseem",
  },
  {
    name: "Miiko Siivonen",
    role: "Researcher",
    faculty: "Faculty of Management and Business",
    profileUrl: "https://www.tuni.fi/en/people/miiko-siivonen",
  },
  {
    name: "Aygun Varol",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/aygun-varol",
  },
  {
    name: "Mahade Hasan",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/mahade-hasan",
  },
  {
    name: "José Siqueira de Cerqueira",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/jose-siqueira-de-cerqueira",
  },
  {
    name: "Toufique Hasan",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/toufique-hasan",
  },
  {
    name: "Pratik Sapkota",
    role: "Researcher",
    faculty: "Faculty of Management and Business",
    profileUrl: "https://www.tuni.fi/en/people/pratik-sapkota",
  },
  {
    name: "Ayman Khan",
    role: "Researcher",
    faculty: "Faculty of Information Technology and Communication Sciences",
    profileUrl: "https://www.tuni.fi/en/people/ayman-khan",
  },
];

export const PIS = TEAM_MEMBERS.filter(
  (m) => m.role === "PI" || m.role === "Co-lead"
);

export const RESEARCHERS = TEAM_MEMBERS.filter((m) => m.role === "Researcher");

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "evil-ai-alive",
    title: "EVIL-AI is alive and well. But how can we mitigate it?",
    date: "June 4, 2025",
    summary:
      "The EVIL-AI project is making strides in understanding the potential risks of advanced AI systems and developing strategies to mitigate harmful behaviors in AI agents.",
  },
  {
    id: "yle-feature",
    title: "Evil-AI PI, Prof. Pirkkalainen, Featured on Yle",
    date: "December 11, 2024",
    summary:
      "Professor Henri Pirkkalainen was featured on Yle discussing the risks of artificial intelligence and the importance of the EVIL-AI research project.",
  },
];

export const STATS: StatItem[] = [
  { value: "\u20AC1.4M", label: "Grant Funding" },
  { value: "15", label: "Researchers" },
  { value: "4", label: "Years" },
  { value: "TAU", label: "Tampere University" },
];

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Research", href: "/research" },
  { label: "Team", href: "/team" },
  { label: "Publications", href: "/publications" },
  { label: "Videos", href: "/videos" },
  { label: "News & Events", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const PI_EMAILS = [
  { name: "Prof. Henri Pirkkalainen", email: "henri.pirkkalainen@tuni.fi" },
  { name: "Prof. Pekka Abrahamsson", email: "pekka.abrahamsson@tuni.fi" },
  { name: "Assoc. Prof. Johanna Virkki", email: "johanna.virkki@tuni.fi" },
];

export const RAG_API_URL =
  process.env.RAG_API_URL || "http://rag-api:8000";
