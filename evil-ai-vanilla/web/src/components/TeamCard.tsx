import { TeamMember } from "@/types";

interface TeamCardProps {
  member: TeamMember;
  featured?: boolean;
}

export default function TeamCard({ member, featured = false }: TeamCardProps) {
  const roleColors = {
    PI: "text-evil-red border-evil-red/30 bg-evil-red/10",
    "Co-lead": "text-evil-amber border-evil-amber/30 bg-evil-amber/10",
    Researcher: "text-evil-muted border-evil-border bg-evil-light-gray/30",
  };

  const initials = member.name
    .replace(/^(Prof\.|Dr\.|Assoc\.\s*Prof\.)\s*/, "")
    .trim()
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <a
      href={member.profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`glass-card p-6 hover:border-evil-red/30 transition-all duration-300 group block ${
        featured ? "md:col-span-1" : ""
      }`}
    >
      {/* Avatar */}
      <div
        className={`mx-auto mb-4 flex items-center justify-center rounded-full border-2 ${
          member.role === "PI"
            ? "border-evil-red/40 bg-evil-red/5"
            : member.role === "Co-lead"
            ? "border-evil-amber/40 bg-evil-amber/5"
            : "border-evil-border bg-evil-light-gray/20"
        } ${featured ? "w-20 h-20 text-2xl" : "w-16 h-16 text-lg"} font-bold text-white group-hover:scale-105 transition-transform duration-300`}
      >
        {initials}
      </div>

      {/* Name */}
      <h3
        className={`text-center font-semibold text-white group-hover:text-evil-red transition-colors ${
          featured ? "text-lg" : "text-sm"
        }`}
      >
        {member.name}
      </h3>

      {/* Role Badge */}
      <div className="flex justify-center mt-2">
        <span
          className={`inline-block px-2.5 py-0.5 text-xs font-medium rounded-full border ${
            roleColors[member.role]
          }`}
        >
          {member.role}
        </span>
      </div>

      {/* Faculty */}
      <p className="text-center text-xs text-evil-muted mt-2 leading-relaxed">
        {member.faculty}
      </p>

      {/* Link indicator */}
      <div className="flex justify-center mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg
          className="w-4 h-4 text-evil-red"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </div>
    </a>
  );
}
