import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { BrushRule, BrushUnderline, INK_EASE, InkReveal } from './InkReveal';

function GraphMotif() {
  const ref = useRef<SVGSVGElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  const nodes = [
    { cx: 36, cy: 52, r: 5 },
    { cx: 88, cy: 26, r: 6 },
    { cx: 112, cy: 66, r: 7.5, fraud: true },
    { cx: 164, cy: 30, r: 5 },
    { cx: 214, cy: 58, r: 6 },
    { cx: 266, cy: 24, r: 5 },
    { cx: 292, cy: 64, r: 5 },
    { cx: 68, cy: 84, r: 4.5 },
    { cx: 168, cy: 82, r: 5 },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [0, 7],
    [7, 2],
    [2, 3],
    [2, 8],
    [3, 4],
    [8, 4],
    [4, 5],
    [4, 6],
    [1, 3],
  ];

  return (
    <svg
      ref={ref}
      viewBox="0 0 328 106"
      className="h-24 w-full text-[#1A1A1A]"
      fill="none"
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => {
        const na = nodes[a];
        const nb = nodes[b];
        const isAlert = na.fraud || nb.fraud;
        return (
          <motion.line
            key={`${a}-${b}`}
            x1={na.cx}
            y1={na.cy}
            x2={nb.cx}
            y2={nb.cy}
            stroke={isAlert ? '#8B1E24' : '#1A1A1A'}
            strokeOpacity={isAlert ? 0.55 : 0.2}
            strokeWidth={isAlert ? 1.6 : 1.1}
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.04, ease: INK_EASE }}
          />
        );
      })}
      {nodes.map((node, idx) => (
        <g key={idx}>
          {node.fraud && (
            <circle
              cx={node.cx}
              cy={node.cy}
              r={15}
              stroke="#8B1E24"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
              className="origin-center transition-transform duration-500 group-hover:scale-125"
              style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
            />
          )}
          <circle
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.fraud ? '#8B1E24' : '#F8F6F2'}
            stroke={node.fraud ? '#8B1E24' : '#1A1A1A'}
            strokeWidth="1.6"
          />
        </g>
      ))}
    </svg>
  );
}

function ReadingMotif() {
  const ref = useRef<SVGSVGElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });

  return (
    <svg
      ref={ref}
      viewBox="0 0 328 106"
      className="h-24 w-full"
      fill="none"
      aria-hidden="true"
    >
      {/* Minimal open editorial spread */}
      <rect
        x="24"
        y="16"
        width="134"
        height="76"
        rx="2"
        fill="#F8F6F2"
        stroke="#1A1A1A"
        strokeOpacity="0.24"
        strokeWidth="1.3"
      />
      <rect
        x="170"
        y="16"
        width="134"
        height="76"
        rx="2"
        fill="#F8F6F2"
        stroke="#1A1A1A"
        strokeOpacity="0.24"
        strokeWidth="1.3"
      />
      {/* Left page text lines + crimson active-recall highlights */}
      {[34, 48, 62, 76].map((y, i) => (
        <motion.line
          key={`l-${y}`}
          x1="40"
          y1={y}
          x2={i === 2 ? 128 : i === 3 ? 112 : 140}
          y2={y}
          stroke={i === 1 ? '#8B1E24' : '#1A1A1A'}
          strokeOpacity={i === 1 ? 0.85 : 0.22}
          strokeWidth={i === 1 ? 4 : 2}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 0.65, delay: 0.12 + i * 0.08, ease: INK_EASE }}
        />
      ))}
      {/* Right page flashcard / active recall callout */}
      <rect
        x="186"
        y="30"
        width="102"
        height="26"
        rx="2"
        fill="#8B1E24"
        fillOpacity="0.09"
        stroke="#8B1E24"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <motion.line
        x1="196"
        y1="43"
        x2="262"
        y2="43"
        stroke="#8B1E24"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease: INK_EASE }}
      />
      <line x1="186" y1="68" x2="278" y2="68" stroke="#1A1A1A" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <line x1="186" y1="79" x2="246" y2="79" stroke="#1A1A1A" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ProjectCard({ project, idx }: { project: ProjectItem; idx: number }) {
  return (
    <InkReveal delay={0.12 + idx * 0.14} className="flex h-full">
      <article className="group relative flex h-full w-full flex-col rounded-[2px] border border-[#1A1A1A]/15 bg-[#F8F6F2] p-6 text-[#1A1A1A] shadow-[0_1px_0_rgba(26,26,26,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_rgba(26,26,26,0.28)] sm:p-8">
        {/* Card header: index, tag & subtle status */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#8B1E24]">
              NO. {project.index}
            </span>
            <span className="rounded-[2px] border border-[#8B1E24]/30 bg-[#8B1E24]/[0.07] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8B1E24]">
              {project.tag}
            </span>
          </div>

          {project.status && (
            <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.1em] text-[#4E4A46]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B1E24]" />
              {project.status}
            </span>
          )}
        </div>

        {/* Minimalist interactive editorial motif box */}
        <div className="editorial-draft-grid mb-6 overflow-hidden border border-[#1A1A1A]/12 bg-[#EFECE5] px-4 py-3">
          {project.motif === 'graph' ? <GraphMotif /> : <ReadingMotif />}
        </div>

        {/* Project title */}
        <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-[-0.02em] text-[#1A1A1A] transition-colors duration-200 group-hover:text-[#8B1E24] sm:text-3xl">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-[15px] leading-relaxed text-[#4E4A46] sm:text-base">
          {project.description}
        </p>

        {/* Key metrics strip */}
        <div className="mt-6 grid grid-cols-3 divide-x divide-[#1A1A1A]/12 border-y border-[#1A1A1A]/12 py-3.5">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="px-2.5 first:pl-0 last:pr-0">
              <div className="font-[family-name:var(--font-heading)] text-base font-bold text-[#1A1A1A] sm:text-lg">
                {metric.value}
              </div>
              <div className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.06em] text-[#75706A]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech stack tags */}
        <div className="mt-6">
          <p className="mb-2.5 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-[#75706A]">
            Tech Stack
          </p>
          <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
            {project.techStack.map((tech) => (
              <li
                key={tech}
                className="rounded-[2px] border border-[#1A1A1A]/14 bg-[#EFECE5]/80 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#1A1A1A]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Action links pinned cleanly to card bottom */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-2 rounded-[2px] bg-[#8B1E24] px-5 py-2.5 font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-[0.12em] text-[#F8F6F2] transition-colors hover:bg-[#6E161B]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`group/btn inline-flex items-center gap-2 rounded-[2px] px-5 py-2.5 font-[family-name:var(--font-heading)] text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
              project.liveDemoUrl
                ? 'border border-[#1A1A1A]/30 text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F8F6F2]'
                : 'bg-[#1A1A1A] text-[#F8F6F2] hover:bg-[#8B1E24]'
            }`}
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </a>
        </div>
      </article>
    </InkReveal>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="crimson-grain relative scroll-mt-16 overflow-hidden bg-[#8B1E24] py-20 text-[#F8F6F2] sm:py-28 lg:py-32"
    >
      {/* Subtle oversized background editorial watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 left-0 select-none overflow-hidden text-center font-[family-name:var(--font-display)] text-[clamp(6rem,20vw,18rem)] leading-none uppercase text-[#F8F6F2]/[0.045]"
      >
        SELECTED
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <InkReveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.18em] text-[#F8F6F2]/80">
              02 / Selected Projects
            </p>
            <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#F8F6F2]/65">
              02 Production Builds
            </p>
          </div>
        </InkReveal>

        <BrushRule colorClass="bg-[#F8F6F2]/25" delay={0.12} className="my-5" />

        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <InkReveal direction="wipe" className="w-fit">
            <h2 className="section-display uppercase text-[#F8F6F2]">
              WORK THAT RUNS.
            </h2>
            <BrushUnderline color="#F8F6F2" delay={0.35} className="mt-2 max-w-md opacity-85" />
          </InkReveal>

          <InkReveal delay={0.2}>
            <p className="max-w-sm text-sm leading-relaxed text-[#F8F6F2]/82 sm:text-[15px]">
              Systems engineered end-to-end — trained on real datasets, served through FastAPI,
              and delivered through crisp React interfaces.
            </p>
          </InkReveal>
        </div>

        {/* Cream interactive project cards grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
