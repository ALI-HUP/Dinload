import Link from "next/link";

interface TileProps {
  title: string;
  icon: React.ReactNode;
  subtitle?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  badge?: string;
  highlight?: boolean;
  className?: string;
}

export default function Tile({
  title,
  icon,
  subtitle,
  href,
  onClick,
  badge,
  highlight,
  className = "",
}: TileProps) {
  const style = `card group relative flex h-full w-full min-h-40 md:min-h-52 flex-col items-center justify-center gap-3 md:gap-4 p-3 text-center transition hover:-translate-y-1 active:scale-95 ${highlight ? "border-2 border-yellow-400/60" : "hover:border-blue-bold"} ${className}`;
  const content = (
    <>
      {badge && (
        <span className="absolute top-2 left-2 rounded-full bg-yellow-400 px-2.5 py-0.5 text-xs font-black text-bg-dark">
          {badge}
        </span>
      )}
      <span
        className={`flex rounded-2xl p-3 md:p-4 text-3xl md:text-4xl ${highlight ? "bg-yellow-400/15 text-yellow-400" : "bg-blue-bold/10 text-blue-bold"}`}
      >
        {icon}
      </span>
      <span className="text-base md:text-xl font-black">{title}</span>
      {subtitle && (
        <span className="text-sm font-bold text-text-primary/60">
          {subtitle}
        </span>
      )}
    </>
  );
  if (!href)
    return (
      <button type="button" onClick={onClick} className={style}>
        {content}
      </button>
    );
  return href.startsWith("/") ? (
    <Link href={href} className={style}>
      {content}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={style}>
      {content}
    </a>
  );
}
