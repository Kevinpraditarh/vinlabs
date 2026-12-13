"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Network, Radio } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UNIVERSE_NODES } from "@/data/universe";
import { Reveal } from "@/components/ui/Reveal";

export function VinlabsDigitalUniverseSection() {
  const { locale, t, navigateToContactWithPrefill } = useApp();
  const [selectedId, setSelectedId] = useState<string>("software-engineering");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId || selectedId;
  const activeNode = useMemo(
    () => UNIVERSE_NODES.find((n) => n.id === activeId) || UNIVERSE_NODES[0],
    [activeId]
  );

  // Deduplicated undirected edge pairs
  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: (typeof UNIVERSE_NODES)[number]; to: (typeof UNIVERSE_NODES)[number]; key: string }[] = [];
    for (const node of UNIVERSE_NODES) {
      for (const targetId of node.connectedTo) {
        const key = [node.id, targetId].sort().join("--");
        if (!seen.has(key)) {
          const target = UNIVERSE_NODES.find((n) => n.id === targetId);
          if (target) {
            seen.add(key);
            list.push({ from: node, to: target, key });
          }
        }
      }
    }
    return list;
  }, []);

  const isConnectedToActive = (nodeId: string) =>
    nodeId === activeNode.id || activeNode.connectedTo.includes(nodeId);

  return (
    <section
      id="digital-universe"
      className="relative border-b border-border-subtle bg-tech-grid-dense py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "03 // VINLABS DIGITAL UNIVERSE" : "03 // VINLABS DIGITAL UNIVERSE"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Setiap kapabilitas dirancang sebagai satu ekosistem yang saling menguatkan."
                : "Every capability engineered as one interconnected digital ecosystem."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Arahkan kursor atau pilih node domain di bawah untuk melihat bagaimana rekayasa perangkat lunak, data, AI, cloud, dan desain produk saling terhubung."
                : "Hover or tap any domain node below to inspect how software engineering, enterprise systems, AI, cloud infrastructure, data, and product design interconnect."}
            </p>
          </Reveal>
        </div>

        {/* Accessible Quick Selector Bar (ideal for keyboard & touch devices) */}
        <div
          role="tablist"
          aria-label={locale === "id" ? "Node ekosistem Vinlabs" : "Vinlabs ecosystem nodes"}
          className="mb-6 flex flex-wrap gap-2"
        >
          {UNIVERSE_NODES.map((node) => {
            const isCurrent = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`inline-flex items-center gap-2 border px-3.5 py-2 font-mono text-xs transition-colors ${
                  isCurrent
                    ? "badge-lime border-[#D7FF64] font-semibold"
                    : "border-border-subtle bg-bg-primary/90 text-fg-secondary hover:border-border-strong hover:text-fg-primary"
                }`}
              >
                <span>{node.code}</span>
                <span>{t(node.shortLabel)}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Topology Canvas + Inspector Split */}
        <div className="grid grid-cols-1 border border-border-subtle bg-bg-primary/92 lg:grid-cols-12">
          {/* Interactive SVG Network Visualization */}
          <div className="relative overflow-hidden border-b border-border-subtle p-4 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
            <div className="mb-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg-muted">
              <span className="inline-flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 text-accent" />
                <span>ECOSYSTEM TOPOLOGY // INTERACTIVE</span>
              </span>
              <span>
                {activeNode.connectedTo.length}{" "}
                {locale === "id" ? "KONEKSI AKTIF" : "ACTIVE LINKS"}
              </span>
            </div>

            <div className="relative aspect-[5/3] w-full">
              <svg
                viewBox="0 0 1000 600"
                className="h-full w-full select-none"
                role="img"
                aria-label={
                  locale === "id"
                    ? "Diagram jaringan interaktif ekosistem teknologi Vinlabs"
                    : "Interactive network graph of the Vinlabs technology ecosystem"
                }
              >
                <defs>
                  <radialGradient id="universeGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#D7FF64" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="#D7FF64" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Architectural reference rings */}
                <circle
                  cx="500"
                  cy="310"
                  r="235"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.08"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="500"
                  cy="310"
                  r="130"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.08"
                />

                {/* Glow behind active node */}
                <circle cx={activeNode.x} cy={activeNode.y} r="92" fill="url(#universeGlow)" />

                {/* Edges */}
                {edges.map(({ from, to, key }) => {
                  const isHighlighted =
                    from.id === activeNode.id || to.id === activeNode.id;
                  const pathD = `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
                  return (
                    <g key={key}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={isHighlighted ? "#D7FF64" : "currentColor"}
                        strokeOpacity={isHighlighted ? 0.85 : 0.14}
                        strokeWidth={isHighlighted ? 2 : 1}
                        className="transition-all duration-300"
                      />
                      {isHighlighted && (
                        <circle r="3.5" fill="#D7FF64">
                          <animateMotion
                            dur="2.8s"
                            repeatCount="indefinite"
                            path={pathD}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}

                {/* Nodes */}
                {UNIVERSE_NODES.map((node) => {
                  const isActive = node.id === activeNode.id;
                  const isLinked = isConnectedToActive(node.id);
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={t(node.label)}
                      aria-pressed={isActive}
                      className="cursor-pointer outline-none"
                    >
                      {/* Outer Selection Halo */}
                      <circle
                        r={isActive ? 38 : 28}
                        fill="var(--bg-primary)"
                        stroke={isActive ? "#D7FF64" : "currentColor"}
                        strokeOpacity={isActive ? 1 : isLinked ? 0.55 : 0.22}
                        strokeWidth={isActive ? 2 : 1.2}
                        className="transition-all duration-300"
                      />
                      {/* Inner Core */}
                      <circle
                        r={isActive ? 10 : 6}
                        fill={isActive ? "#D7FF64" : isLinked ? "currentColor" : "var(--fg-muted)"}
                        fillOpacity={isActive ? 1 : isLinked ? 0.85 : 0.4}
                        className="transition-all duration-300"
                      />
                      {/* Node Code & Label */}
                      <text
                        y={isActive ? 58 : 48}
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="14"
                        fontWeight={isActive ? "700" : "500"}
                        opacity={isLinked ? 1 : 0.45}
                        className="font-editorial transition-opacity duration-300"
                      >
                        {t(node.shortLabel)}
                      </text>
                      <text
                        y={isActive ? -46 : -36}
                        textAnchor="middle"
                        fill={isActive ? "#D7FF64" : "currentColor"}
                        fontSize="11"
                        opacity={isActive ? 1 : 0.55}
                        fontFamily="monospace"
                      >
                        {node.code}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right Inspector Details */}
          <div className="flex flex-col justify-between bg-bg-surface/40 p-6 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                  <Network className="h-4 w-4" />
                  <span>{activeNode.code}</span>
                </span>
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-fg-muted">
                  {locale === "id" ? "DOMAIN AKTIF" : "ACTIVE DOMAIN"}
                </span>
              </div>

              <h3 className="font-editorial mt-6 text-2xl font-semibold text-fg-primary sm:text-3xl">
                {t(activeNode.label)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                {t(activeNode.description)}
              </p>

              {/* Related Capabilities */}
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Kapabilitas Terkait" : "Related Capabilities"}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeNode.relatedCapabilities.map((cap, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-3 border border-border-subtle bg-bg-primary/70 px-3.5 py-2.5 text-sm text-fg-primary"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#D7FF64]" />
                      <span>{t(cap)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connected Sibling Domains */}
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Terhubung Langsung Dengan" : "Directly Connected With"}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeNode.connectedTo.map((targetId) => {
                    const sibling = UNIVERSE_NODES.find((n) => n.id === targetId);
                    if (!sibling) return null;
                    return (
                      <button
                        key={sibling.id}
                        type="button"
                        onClick={() => setSelectedId(sibling.id)}
                        className="border border-border-strong bg-bg-primary/60 px-3 py-1.5 font-mono text-xs text-fg-secondary transition-colors hover:border-[#D7FF64] hover:text-fg-primary"
                      >
                        {t(sibling.shortLabel)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <button
                type="button"
                onClick={() =>
                  navigateToContactWithPrefill({
                    source: "capability",
                    category: activeNode.label.en,
                    description:
                      locale === "id"
                        ? `Eksplorasi domain ${activeNode.label.id} dari Vinlabs Digital Universe.`
                        : `Exploring ${activeNode.label.en} from Vinlabs Digital Universe.`,
                  })
                }
                className="badge-lime inline-flex w-full items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
              >
                <span>{t(activeNode.ctaLabel)}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
