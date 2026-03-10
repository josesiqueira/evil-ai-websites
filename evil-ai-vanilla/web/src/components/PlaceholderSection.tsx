interface PlaceholderSectionProps {
  title: string;
  subtitle: string;
  message: string;
  icon?: React.ReactNode;
}

export default function PlaceholderSection({
  title,
  subtitle,
  message,
  icon,
}: PlaceholderSectionProps) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center max-w-lg mx-auto px-4">
        {/* Icon */}
        <div className="mb-6 flex justify-center">
          {icon || (
            <div className="w-20 h-20 rounded-full bg-evil-gray border border-evil-border/50 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-evil-muted"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className="heading-md text-white mb-2">{title}</h2>

        {/* Subtitle */}
        <p className="text-evil-red font-mono text-sm uppercase tracking-wider mb-4">
          {subtitle}
        </p>

        {/* Message */}
        <p className="text-body text-evil-muted">{message}</p>

        {/* Decorative line */}
        <div className="mt-8 flex justify-center">
          <div className="red-line" />
        </div>
      </div>
    </div>
  );
}
