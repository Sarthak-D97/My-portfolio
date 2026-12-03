import Image from "next/image";
import { Container } from "@/components/ui/container";
import { RunningHead } from "@/components/ui/section";
import { ExternalLink } from "@/components/ui/external-link";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import { lireons } from "@/data/profile";
import { cn, dots } from "@/lib/utils";

/** Column templates for the system-map rows (index-aligned with lireons.systemMap). */
const rowGrid = [
  "sm:grid-cols-[1.4fr_1.2fr_0.4fr]", // tenant domains
  "grid-cols-1", // edge
  "sm:grid-cols-2 lg:grid-cols-3", // services
  "sm:grid-cols-[2fr_3fr]", // data & platform
];

/**
 * Section 04 — the founder case study. A full-bleed plate that keeps Lireons' own
 * petrol and mist tokens in both themes; the wrapper draws the 1px joins in the page's rule colour.
 */
export function Lireons() {
  return (
    <div className="border-t border-border">
      <section
        id="lireons"
        aria-labelledby="lireons-title"
        className="plate-lireons relative scroll-mt-14 bg-bg py-[clamp(6rem,11vw,11rem)] text-fg"
      >
        <Container className="relative">
          {/* Running head — same construction as every other section, plus the brand mark. */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <RunningHead index="04" label="Case study — Founder" />
            <span className="flex items-center gap-6">
              <Image src={lireons.logo} alt="Lireons" width={930} height={381} className="h-auto w-32" />
              <ExternalLink href={lireons.url} className="meta link-ink text-fg">
                {lireons.domain}
              </ExternalLink>
            </span>
          </div>

          <div className="grid gap-x-6 lg:grid-cols-12">
            <h2 id="lireons-title" data-reveal="clip" className="mt-8 text-display-lg text-fg sm:mt-10 lg:col-span-9">
              {lireons.title}
            </h2>
            <p className="mt-5 max-w-[60ch] text-lede text-muted lg:col-span-8">{lireons.subtitle}</p>
          </div>

          {/* Body grid: spec sheet (sticky) + chapters */}
          <div className="mt-12 grid gap-x-6 gap-y-12 lg:mt-16 lg:grid-cols-12">
            <aside className="lg:col-span-5 lg:self-start lg:sticky lg:top-[5.5rem]" aria-label="Lireons specification">
              <dl className="meta">
                {lireons.spec.map((row) => (
                  <div key={row.label} className="grid grid-cols-[112px_1fr] gap-3 border-t border-border py-2.5">
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="text-fg">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
                {lireons.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-metric text-fg">{m.value}</p>
                    <p className="label mt-3 text-muted">{m.label}</p>
                  </div>
                ))}
              </div>
              <p className="meta mt-6 text-muted">{dots(lireons.owned)}</p>
            </aside>

            <Reveal as="ol" className="lg:col-span-7" stagger={0.08}>
              {lireons.chapters.map((c) => (
                <RevealItem as="li" key={c.n} className="grid grid-cols-[48px_1fr] border-t border-border py-8 lg:py-9">
                  <span className="meta text-accent">{c.n}</span>
                  <div>
                    <h3 className="text-display-md text-fg">{c.title}</h3>
                    <p className="mt-3 max-w-[52ch] text-body-sm text-muted">{c.body}</p>
                  </div>
                </RevealItem>
              ))}
            </Reveal>
          </div>

          {/* Real captures of the live site; the first leads at full width. */}
          <Reveal as="ul" className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-20" stagger={0.08}>
            {lireons.screens.map((shot, i) => (
              <RevealItem as="li" key={shot.file} className={cn(i === 0 && "sm:col-span-2")}>
                <figure>
                  <Image
                    src={`/projects/lireons/${shot.file}.jpg`}
                    alt={shot.alt}
                    width={1600}
                    height={1000}
                    sizes={i === 0 ? "(min-width: 1320px) 1224px, calc(100vw - 40px)" : "(min-width: 1320px) 600px, (min-width: 640px) 50vw, calc(100vw - 40px)"}
                    className="w-full border border-border"
                  />
                  <figcaption className="mt-3 text-body-sm text-muted">
                    <ExternalLink href={`${lireons.url}${shot.path}`} className="link-ink font-medium text-fg">
                      {shot.title}
                    </ExternalLink>
                    <span className="mt-1 block max-w-[60ch]">{shot.body}</span>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </Reveal>
          <p className="meta mt-6 text-muted">
            Captured from {lireons.domain}, {lireons.screenshotCaptured}. Names and figures on screen are sample data.
          </p>

          {/* System map — DOM-built, reflows, no illustration. */}
          <div
            className="mt-16 lg:mt-20"
            role="img"
            aria-label="Lireons system map: illustrative tenant domains resolve at the edge to the Next.js web app, NestJS API, sandboxed code judge, live classes, video and payments over tenant-tagged PostgreSQL with row-level security, running on Docker, Kubernetes, Terraform and AWS."
          >
            <p className="label text-muted">System map</p>
            <div className="mt-4">
              {lireons.systemMap.map((row, ri) => (
                <div key={row.title}>
                  {ri > 0 ? <div className="mx-auto h-6 w-px bg-border-strong" aria-hidden="true" /> : null}
                  <div className="label mb-2 flex items-baseline justify-between text-muted">
                    <span>{row.title}</span>
                    {"note" in row && row.note ? <span className="hidden sm:inline">{dots(row.note)}</span> : null}
                  </div>
                  <div className={cn("grid gap-3", rowGrid[ri])}>
                    {row.boxes.map((box) => (
                      <div key={box} className={cn("meta border border-border bg-surface px-4 py-3 text-fg", box === "…" && "hidden sm:block")}>
                        {dots(box)}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Closing row */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <p className="label text-muted">{lireons.closing}</p>
            <ExternalLink
              href={lireons.url}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-btn border border-fg bg-fg px-5 font-sans text-[0.9375rem] font-semibold text-bg transition-colors hover:border-accent hover:bg-accent hover:text-accent-fg sm:w-auto"
            >
              Visit {lireons.domain}
            </ExternalLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
