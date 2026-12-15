/** Animated stack diagram: one request flowing client → API → database. */

type NodeDef = { x: number; y: number; w: number; label: string; sub: string; tone: "a" | "b" };

const nodes: NodeDef[] = [
  { x: 20,  y: 80,  w: 150, label: "Next.js",    sub: "React frontend", tone: "a" },
  { x: 285, y: 20,  w: 150, label: "Express.js", sub: "Node.js API",    tone: "b" },
  { x: 285, y: 140, w: 150, label: "FastAPI",    sub: "Python API",     tone: "b" },
  { x: 550, y: 80,  w: 150, label: "PostgreSQL", sub: "Database",       tone: "a" },
];

const paths = [
  { id: "p1", d: "M170 110 C 230 110, 230 50, 285 50",   delay: "0s" },
  { id: "p2", d: "M170 110 C 230 110, 230 170, 285 170", delay: "0.9s" },
  { id: "p3", d: "M435 50 C 495 50, 495 110, 550 110",   delay: "1.8s" },
  { id: "p4", d: "M435 170 C 495 170, 495 110, 550 110", delay: "2.7s" },
];

export function HeroDiagram() {
  return (
    <svg
      viewBox="0 0 720 220"
      role="img"
      aria-label="Diagram: a Next.js frontend calls Express.js and FastAPI services, which read from PostgreSQL"
      className="mx-auto w-full max-w-3xl"
    >
      <defs>
        <linearGradient id="hd-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(var(--grad-a))" />
          <stop offset="100%" stopColor="hsl(var(--grad-b))" />
        </linearGradient>
      </defs>

      {paths.map((p) => (
        <path key={p.id} id={p.id} d={p.d} fill="none" stroke="url(#hd-grad)" strokeWidth="1.5" strokeOpacity="0.7" className="flow-line" />
      ))}

      {paths.map((p) => (
        <circle key={`${p.id}-dot`} r="4" fill="url(#hd-grad)" className="packet">
          <animateMotion dur="2.8s" begin={p.delay} repeatCount="indefinite" path={p.d} />
        </circle>
      ))}

      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect
            x={n.x - 5} y={n.y - 5} width={n.w + 10} height={70} rx="18"
            fill="none" stroke="url(#hd-grad)" strokeOpacity="0.5"
            className="node-ring" style={{ animationDelay: `${i * 0.6}s` }}
          />
          <rect x={n.x} y={n.y} width={n.w} height={60} rx="14" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
          <text x={n.x + n.w / 2} y={n.y + 27} textAnchor="middle" fontSize="15" fontWeight="600" fill="hsl(var(--foreground))" style={{ fontFamily: "var(--font-sans), system-ui" }}>
            {n.label}
          </text>
          <text x={n.x + n.w / 2} y={n.y + 44} textAnchor="middle" fontSize="11" fill="hsl(var(--muted-foreground))" style={{ fontFamily: "var(--font-sans), system-ui" }}>
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}
