import { NewsItem } from "@/types";

interface NewsCardProps {
  item: NewsItem;
}

export default function NewsCard({ item }: NewsCardProps) {
  return (
    <div className="glass-card p-6 hover:border-evil-red/30 transition-all duration-300 group">
      {/* Date */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-evil-red" />
        <span className="text-sm font-mono text-evil-muted">{item.date}</span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-evil-red transition-colors">
        {item.title}
      </h3>

      {/* Summary */}
      <p className="text-sm text-evil-text/70 leading-relaxed">
        {item.summary}
      </p>

      {/* Read More */}
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 mt-4 text-sm text-evil-red hover:text-evil-amber transition-colors"
        >
          Read more
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </a>
      )}
    </div>
  );
}
