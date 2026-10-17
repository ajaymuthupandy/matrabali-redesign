const tones = {
  white: "bg-white",
  muted: "bg-muted",
  dark: "bg-ink text-white/70",
} as const;

/** The only source of vertical spacing between blocks. No outer margins, so nothing collapses into gaps. */
export function Section({
  tone = "white",
  compact,
  className = "",
  children,
  id,
  reveal = false,
}: {
  tone?: keyof typeof tones;
  compact?: boolean;
  className?: string;
  children: React.ReactNode;
  id?: string;
  /** Fade the whole block in on scroll. Leave off when children animate themselves. */
  reveal?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 ${tones[tone]} ${compact ? "py-8 md:py-10" : "py-10 md:py-12"} ${className}`}
    >
      <div className="container-site" data-reveal={reveal || undefined}>
        {children}
      </div>
    </section>
  );
}

/** Heading row: title (+ optional one-liner) on the left, optional action on the right. */
export function SectionHead({
  title,
  lead,
  action,
  light,
}: {
  title: string;
  lead?: string;
  action?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div data-reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="max-w-2xl">
        <h2 className={`text-[30px] font-light md:text-[38px] ${light ? "text-white" : ""}`}>{title}</h2>
        {lead && <p className={`mt-2 text-[16px] ${light ? "text-white/75" : ""}`}>{lead}</p>}
      </div>
      {action}
    </div>
  );
}
