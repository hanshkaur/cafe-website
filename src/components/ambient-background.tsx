export function AmbientBackground() {
  const beans = Array.from({ length: 14 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-40 -left-40 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,oklch(0.78_0.13_75/0.18),transparent_70%)] blur-3xl" />
      <div className="absolute top-1/3 -right-40 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.10_45/0.20),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,oklch(0.78_0.13_75/0.12),transparent_70%)] blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>\")",
        }}
      />
      {beans.map((_, i) => {
        const left = (i * 7.3) % 100;
        const dur = 18 + ((i * 3) % 14);
        const delay = -(i * 1.7);
        const size = 10 + (i % 5) * 3;
        return (
          <span
            key={i}
            className="animate-bean absolute block rounded-full"
            style={{
              left: `${left}%`,
              width: size,
              height: size * 1.4,
              background:
                "radial-gradient(ellipse at 30% 30%, oklch(0.45 0.06 45), oklch(0.22 0.03 40))",
              boxShadow: "inset -1px -2px 2px oklch(0 0 0 / 0.5)",
              animationDuration: `${dur}s`,
              animationDelay: `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
