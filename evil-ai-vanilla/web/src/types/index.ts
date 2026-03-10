export interface TeamMember {
  name: string;
  role: "PI" | "Co-lead" | "Researcher";
  faculty: string;
  profileUrl: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  link?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface StatItem {
  value: string;
  label: string;
}
