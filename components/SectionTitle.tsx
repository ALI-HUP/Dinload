export default function SectionTitle({ children, as: Tag = "h2" }: { children: React.ReactNode; as?: "h1" | "h2" }) {
  const main = Tag === "h1";
  return (
    <div className="flex items-center gap-3">
      <span className={`w-1.5 shrink-0 rounded-full bg-blue-bold ${main ? "h-9 md:h-12" : "h-7 md:h-8"}`} />
      <Tag className={`font-black leading-tight ${main ? "text-3xl md:text-5xl" : "text-xl md:text-3xl"}`}>{children}</Tag>
    </div>
  );
}
