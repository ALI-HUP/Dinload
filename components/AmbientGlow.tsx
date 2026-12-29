export default function AmbientGlow({ src }: { src: string }) {
  return (
    <div
      aria-hidden
      className="hidden min-[2561px]:block absolute inset-0 overflow-hidden pointer-events-none"
    >
      <img
        key={src}
        src={src}
        alt=""
        className="w-full h-full object-cover scale-125 blur-3xl opacity-30"
      />
      <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-bg-primary/30 to-transparent" />
    </div>
  );
}
