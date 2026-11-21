import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";

export function GraphicSection() {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("hello@johnartie.work");
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyStatus("idle"), 3500);
  }

  return (
    <section
      id="graphic"
      aria-labelledby="project-cta-heading"
      className="relative isolate scroll-mt-ds-3xl overflow-hidden bg-accent py-ds-2xl text-accent-foreground lg:scroll-mt-ds-2xl lg:py-ds-3xl"
      data-oid="7862283366" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--foreground) 14%, transparent), transparent 60%), radial-gradient(ellipse at 0% 100%, color-mix(in srgb, var(--background) 24%, transparent), transparent 65%)" }} data-oid="65d8024ad8"
      />
      <div className="mx-auto min-w-0 max-w-[2400px] px-ds-lg sm:px-ds-xl lg:px-ds-2xl 2xl:px-ds-3xl" data-oid="8e2be306c1">
        <div className="flex flex-wrap items-center justify-between gap-ds-md border-t border-accent-foreground/30 pt-ds-md" data-oid="63b5e6840f">
          <p className="type-label uppercase text-accent-foreground" data-oid="638615f566">Your idea. Our next collaboration.</p>
          <ArrowUpRight className="size-6 text-accent-foreground" aria-hidden="true" data-oid="c59c9451e1" />
        </div>

        <div className="grid items-end gap-ds-xl py-ds-2xl lg:grid-cols-12 lg:gap-ds-2xl lg:py-ds-3xl" data-oid="ecaaeee253">
          <h2
            id="project-cta-heading"
            className="min-w-0 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.05em] text-accent-foreground sm:text-7xl lg:col-span-8 lg:text-display xl:text-[clamp(6rem,5.5vw,10rem)]"
            data-oid="90714a8796"
          >
            Let’s make<br data-oid="c025393ceb" />it happen<span className="text-accent-foreground/50" data-oid="76288cb0df">.</span>
          </h2>
          <div className="flex min-w-0 flex-col items-start gap-ds-lg lg:col-span-4" data-oid="8948bf756e">
            <p className="type-body max-w-md text-accent-foreground/85" data-oid="ffead58711">
              A story to tell, a brand to build, or a cut that needs a little more soul. Let’s turn what you have in mind into something worth watching.
            </p>
            <a
              href="mailto:hello@johnartie.work?subject=Let%E2%80%99s%20start%20a%20project"
              className="type-label inline-flex min-h-14 w-full items-center justify-between gap-ds-xl rounded-md bg-foreground px-ds-lg py-ds-md text-background transition-colors hover:bg-foreground/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground sm:w-auto" data-oid="98943bd1d2"
            >
              Start a project
              <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" data-oid="8ca0fd8a5b" />
            </a>
            <p className="type-caption max-w-xs text-accent-foreground/75" data-oid="d53518d15c">Tell me a little about your idea, your timeline, and what you’d like to create.</p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-ds-lg border-t border-accent-foreground/30 pt-ds-lg lg:flex-row lg:items-center" data-oid="fd0cf3e8cc">
          <ul aria-label="Creative services" className="flex flex-wrap items-center gap-x-ds-lg gap-y-ds-sm" data-oid="a5b8353178">
            <li className="type-caption uppercase text-accent-foreground/85" data-oid="53234fc120">Video editing</li>
            <li className="type-caption uppercase text-accent-foreground/85" data-oid="e4dfcb6e5e">Motion design</li>
            <li className="type-caption uppercase text-accent-foreground/85" data-oid="4a28d9e28f">Graphic design</li>
          </ul>
          <div className="flex max-w-full flex-wrap items-center gap-x-ds-lg gap-y-ds-sm" data-oid="4e1db344c9" data-oid-text-editable="false" data-oid-text-source="element:a|element:button|expression:52cecd2f9644">
            <a href="mailto:hello@johnartie.work" className="type-label inline-flex items-center gap-ds-sm break-all text-accent-foreground underline decoration-accent-foreground/40 underline-offset-4 hover:decoration-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground" data-oid="1e51469380">
              hello@johnartie.work
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" data-oid="6b20e76cdf" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copyStatus === "copied" ? "Email address copied" : "Copy email address"}
              className="type-caption inline-flex min-h-11 items-center gap-ds-sm rounded-md border border-accent-foreground/30 px-ds-md text-accent-foreground transition-colors hover:bg-accent-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-foreground" data-oid="a2a72e807a" data-oid-text-editable="false" data-oid-text-source="expression:c3cd98854b9f|element:span"
            >
              {copyStatus === "copied" ? <Check className="size-4" aria-hidden="true" data-oid="3821ccab1e" /> : <Copy className="size-4" aria-hidden="true" data-oid="9765c46d0e" />}
              <span aria-live="polite" data-oid="a3f25e7a8d">{copyStatus === "copied" ? "Copied" : "Copy email"}</span>
            </button>
            {copyStatus === "error" && <p role="status" className="type-caption text-accent-foreground" data-oid="2198786f7f">Couldn’t copy. Use the email link instead.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
