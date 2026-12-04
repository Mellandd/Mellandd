import { KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";

// The map is drawn on a 1200 x 360 field; node positions are fractions of it.
const VW = 1200;
const VH = 345;

type NodeType = "past" | "current" | "upcoming";
type LabelDir = "above" | "below";

interface TNode {
  id: string;
  label: string;
  years: string;
  place: string;
  short: string;
  note?: string;
  x: number;
  y: number;
  type: NodeType;
  labelDir: LabelDir;
}

const NODES: TNode[] = [
  {
    id: "institute",
    short: "Cartagena, Spain",
    label: "Secondary education",
    years: "Until 2017",
    place: "Cartagena, Spain",
    x: 0.075,
    y: 0.5,
    type: "past",
    labelDir: "above",
  },
  {
    id: "bsmath",
    short: "Univ. de Murcia",
    label: "B.S. Mathematics",
    years: "2017 to 2022",
    place: "Universidad de Murcia",
    note: "Studied alongside Computer Science.",
    x: 0.3,
    y: 0.22,
    type: "past",
    labelDir: "above",
  },
  {
    id: "bscs",
    short: "Univ. de Murcia",
    label: "B.S. Computer Science",
    years: "2017 to 2022",
    place: "Universidad de Murcia",
    note: "Studied alongside Mathematics.",
    x: 0.3,
    y: 0.78,
    type: "past",
    labelDir: "below",
  },
  {
    id: "master",
    short: "Univ. de Murcia",
    label: "M.S. Big Data",
    years: "2022 to 2023",
    place: "Universidad de Murcia",
    note: "Big Data Analysis Technologies.",
    x: 0.52,
    y: 0.5,
    type: "past",
    labelDir: "above",
  },
  {
    id: "phd",
    short: "Univ. de Murcia",
    label: "Ph.D. Computer Science",
    years: "2023 to now",
    place: "University of Murcia, AI research",
    note: "Focus: Artificial Intelligence.",
    x: 0.72,
    y: 0.5,
    type: "current",
    labelDir: "above",
  },
  {
    id: "research",
    short: "Osnabrück and DFKI",
    label: "Research stay",
    years: "2026, 3 months",
    place: "Univ. Osnabrück and DFKI, Germany",
    note: "Visiting AI researcher.",
    x: 0.72,
    y: 0.8,
    type: "past",
    labelDir: "below",
  },
  {
    id: "defence",
    short: "Univ. de Murcia",
    label: "Thesis defence",
    years: "Jan 2027",
    place: "Ph.D., Univ. Murcia",
    note: "Planned.",
    x: 0.92,
    y: 0.5,
    type: "upcoming",
    labelDir: "above",
  },
];

const EDGES = [
  { from: "institute", to: "bsmath", upcoming: false },
  { from: "institute", to: "bscs", upcoming: false },
  { from: "bsmath", to: "master", upcoming: false },
  { from: "bscs", to: "master", upcoming: false },
  { from: "master", to: "phd", upcoming: false },
  { from: "phd", to: "research", upcoming: false },
  { from: "phd", to: "defence", upcoming: true },
];

const byId = (id: string) => NODES.find((n) => n.id === id)!;

function getPath(fromId: string, toId: string): string {
  const a = byId(fromId);
  const b = byId(toId);
  const x1 = a.x * VW;
  const y1 = a.y * VH;
  const x2 = b.x * VW;
  const y2 = b.y * VH;
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

/** Every step that leads to `id`, itself included. */
function pathTo(id: string): Set<string> {
  const seen = new Set<string>([id]);
  const stack = [id];
  while (stack.length) {
    const cur = stack.pop()!;
    EDGES.filter((e) => e.to === cur).forEach((e) => {
      if (!seen.has(e.from)) {
        seen.add(e.from);
        stack.push(e.from);
      }
    });
  }
  return seen;
}

/** "this month", "next month", "in 3 months", or null once the date has passed. */
function relativeMonth(label: string): string | null {
  const date = new Date(`1 ${label}`);
  if (Number.isNaN(date.getTime())) return null;
  const now = new Date();
  const months = (date.getFullYear() - now.getFullYear()) * 12 + (date.getMonth() - now.getMonth());
  if (months < 0) return null;
  if (months === 0) return "this month";
  if (months === 1) return "next month";
  return `in ${months} months`;
}

export const TrajectoryGraph = ({ className = "" }: { className?: string }) => {
  const figureRef = useRef<HTMLElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState("phd");
  const [hovered, setHovered] = useState<string | null>(null);
  const [live, setLive] = useState(false);

  const active = hovered ?? selected;
  const lit = useMemo(() => pathTo(active), [active]);
  const shown = byId(active);
  const when = relativeMonth(profile.nextMilestone.date);

  // The one small loop (the planned edge) runs only while the map is on screen.
  useEffect(() => {
    const node = figureRef.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = NODES.findIndex((n) => n.id === selected);
    const next = (index + step + NODES.length) % NODES.length;
    setSelected(NODES[next].id);
    buttons.current[next]?.focus();
  };

  return (
    <figure
      ref={figureRef}
      className={`trajectory ${live ? "is-live" : ""} ${className}`}
      aria-labelledby="trajectory-caption"
    >
      <figcaption className="trajectory__cap">
        <span id="trajectory-caption">Academic trajectory. Choose a step to light the path that led to it.</span>
        <span className="trajectory__next" role="status">
          Next: {profile.nextMilestone.label}, {profile.nextMilestone.date}
          {when ? ` (${when})` : ""}
        </span>
      </figcaption>

      <div className="trajectory__map" role="group" aria-label="Steps, in order" onKeyDown={onKeyDown}>
        <svg
          className="trajectory__edges"
          viewBox={`0 0 ${VW} ${VH}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {EDGES.map((e, i) => (
            <path
              key={`${e.from}-${e.to}`}
              d={getPath(e.from, e.to)}
              pathLength={e.upcoming ? undefined : 1}
              className={[
                "edge",
                e.upcoming ? "edge--planned" : "edge--drawn",
                !e.upcoming && lit.has(e.from) && lit.has(e.to) ? "is-lit" : "",
              ].join(" ")}
              style={{ ["--i" as string]: i }}
            />
          ))}
        </svg>

        {NODES.map((node, i) => (
          <button
            key={node.id}
            ref={(el) => (buttons.current[i] = el)}
            type="button"
            className={[
              "tnode",
              `tnode--${node.labelDir}`,
              node.type === "current" ? "tnode--current" : "",
              node.type === "upcoming" ? "tnode--planned" : "",
              node.id === active ? "is-on" : "",
              lit.has(node.id) ? "is-path" : "",
            ].join(" ")}
            style={{ ["--x" as string]: node.x, ["--y" as string]: node.y }}
            aria-pressed={node.id === selected}
            onClick={() => setSelected(node.id)}
            onFocus={() => setSelected(node.id)}
            onPointerEnter={() => setHovered(node.id)}
            onPointerLeave={() => setHovered(null)}
          >
            <span className="tnode__marker" aria-hidden="true" />
            <span className="tnode__label">
              <span className="tnode__years">{node.years}</span>
              <span className="tnode__title">{node.label}</span>
              <span className="tnode__place">{node.short}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="trajectory__detail" aria-live="polite">
        <span className={`trajectory__detail-years ${shown.type === "upcoming" ? "is-planned" : ""}`}>
          {shown.years}
        </span>
        <span>
          <span className="trajectory__detail-title">{shown.label}</span>
          <span className="trajectory__detail-place">, {shown.place}</span>
        </span>
        <span className="trajectory__detail-note">{shown.note}</span>
      </div>
    </figure>
  );
};
