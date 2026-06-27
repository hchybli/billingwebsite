type PlaceholderLogoProps = {
  name: string;
  initials: string;
};

export function PlaceholderLogo({ name, initials }: PlaceholderLogoProps) {
  return (
    <div className="flex max-w-full items-center gap-2 opacity-45 grayscale sm:gap-2.5">
      <svg
        aria-hidden
        viewBox="0 0 32 32"
        className="h-6 w-6 shrink-0 text-foreground-subtle sm:h-7 sm:w-7"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <text
          x="16"
          y="19"
          textAnchor="middle"
          className="fill-current text-[10px] font-semibold"
          style={{ fontSize: 10 }}
        >
          {initials}
        </text>
      </svg>
      <span className="truncate text-xs font-medium tracking-[-0.01em] text-foreground-subtle sm:text-sm">
        {name}
      </span>
    </div>
  );
}
