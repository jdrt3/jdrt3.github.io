import { ArrowUpRight } from "lucide-react";
import { useGraphicProject } from "./ProjectContext";
import { SunMark } from "./SunMark";

// Each study owns its copy, bento footprint and surface treatment independently.
const studies = [
  {
    id: "G—07", title: "Off the Grid", format: "Poster study / Grid experiments",
    caption: "Order meets a little disruption.",
    description: "A self-initiated poster study that bends a strict modular grid. Checkerboard blocks and an oversized circular interruption explore the tension between structure and spontaneity.",
    className: "xl:col-span-4", surfaceClassName: "bg-foreground text-accent",
  },
  {
    id: "G—08", title: "Type Matters", format: "Typography / Specimen poster",
    caption: "Every letter has a point of view.",
    description: "A type specimen concept celebrating the personality of a single letterform. Dramatic scale, quiet annotations and a compact alphabet turn typographic details into the main event.",
    className: "xl:col-span-2 xl:row-span-2", surfaceClassName: "bg-accent text-accent-foreground",
  },
  {
    id: "G—09", title: "Frequency", format: "Music identity / Poster concept",
    caption: "Sound, translated into shape.",
    description: "An identity experiment for an independent listening session. Concentric rings translate sound waves into a simple visual language, balanced by technical labels and confident typography.",
    className: "xl:col-span-2", surfaceClassName: "bg-card text-accent-foreground",
  },
  {
    id: "G—10", title: "Parallel Lines", format: "Print study / Geometric composition",
    caption: "Same direction. Different energy.",
    description: "A geometric print concept built from repeated diagonal lines. Changes in spacing and scale create a sense of movement without adding decoration, letting rhythm carry the composition.",
    className: "xl:col-span-2", surfaceClassName: "bg-foreground text-accent",
  },
  {
    id: "G—11", title: "Common Ground", format: "Visual identity / Community concept",
    caption: "A place for ideas to meet.",
    description: "A visual identity concept for a neighborhood creative space. Overlapping forms become a meeting point, while a direct wordmark and open layout keep the system welcoming and adaptable.",
    className: "xl:col-span-3", surfaceClassName: "bg-accent text-accent-foreground",
  },
  {
    id: "G—12", title: "After Hours", format: "Event graphics / Ticket design",
    caption: "For the hours that belong to you.",
    description: "An after-dark event identity concept expressed through a collectible ticket. A bold time stamp, perforation-inspired divider and compact event information give the piece a purposeful, tactile character.",
    className: "xl:col-span-3", surfaceClassName: "bg-foreground text-accent",
  },
  {
    id: "G—13", title: "Counterform", format: "Type exploration / Print study",
    caption: "The space between says something.",
    description: "A typographic exploration of positive and negative space. One oversized ampersand is framed like an object, drawing attention to the shapes inside and around the character.",
    className: "xl:col-span-2 xl:row-span-2", surfaceClassName: "bg-foreground text-accent",
  },
  {
    id: "G—14", title: "Field Notes", format: "Editorial / Publication concept",
    caption: "Collected observations. Fresh perspectives.",
    description: "An editorial concept for a collection of everyday observations. A two-page composition pairs a bold cover with a quieter index, using generous margins and a clear hierarchy to give small details room to breathe.",
    className: "xl:col-span-4", surfaceClassName: "bg-card text-accent-foreground",
  },
  {
    id: "G—15", title: "Soft Signal", format: "Digital identity / Pattern system",
    caption: "A small mark. A clear signal.",
    description: "A digital identity study built around a modular dot pattern. A simple change in scale creates a focal point, showing how a restrained graphic system can stay recognizable across different formats.",
    className: "xl:col-span-2", surfaceClassName: "bg-accent text-accent-foreground",
  },
  {
    id: "G—16", title: "New Angle", format: "Campaign concept / Art direction",
    caption: "Look at it a little differently.",
    description: "A campaign poster concept about changing perspective. A rotated frame and a single directional arrow interrupt the page, creating an expressive composition with very few ingredients.",
    className: "xl:col-span-2", surfaceClassName: "bg-foreground text-accent",
  },
  {
    id: "G—17", title: "Form & Function", format: "Packaging / Label system",
    caption: "Useful things, thoughtfully wrapped.",
    description: "A packaging concept for everyday objects. A clear product label, structured information and a distinctive monogram create a flexible system designed to feel considered rather than complicated.",
    className: "xl:col-span-3", surfaceClassName: "bg-foreground text-accent",
  },
  {
    id: "G—18", title: "Outside the Lines", format: "Exhibition identity / Poster concept",
    caption: "A different way to make a mark.",
    description: "An exhibition identity concept for experimental creative work. A typographic statement breaks through a geometric frame, using contrast and controlled misalignment to express the idea of moving beyond a familiar boundary.",
    className: "xl:col-span-3", surfaceClassName: "bg-accent text-accent-foreground",
  },
];

export function GraphicAdditionalProjects() {
  const openProject = useGraphicProject();

  return (
    <>
      {studies.map((study, index) => {
        // Reuse the actual composition in its preview, rather than an unrelated image.
        const artwork = (
          <span className={`relative flex min-h-[calc(var(--ds-space-3xl)*4)] w-full flex-1 flex-col justify-between gap-ds-xl overflow-hidden rounded-md p-ds-lg text-left md:p-ds-xl ${study.surfaceClassName}`} data-oid="78ba5d46b1" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:622d91a4f3c2|expression:9b4159771162|expression:fd092dc2b0e1|expression:304f6249e50a|expression:ca6c7608894d|expression:a36aca5426da|expression:f2d4d410ebf5|expression:e23823ebb2da|expression:c39943c2251b|expression:cfd41f79163f|expression:a94f5cc7a3ed|expression:a5fee04196c4|element:span" data-oid-classname-dynamic="true">
            <span className="type-caption flex items-start justify-between gap-ds-md uppercase" data-oid="f4043af2a7" data-oid-shared="true" data-oid-instance-targetable="true">
              <span data-oid="dc1958f107" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:a91fb7ce1a64|text">{study.title} / Design study</span>
              <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" data-oid="29092c5d7e" data-oid-shared="true" data-oid-instance-targetable="true" />
            </span>

            {study.id === "G—07" && (
              <span className="grid flex-1 items-center gap-ds-xl sm:grid-cols-2" data-oid="ff19caa385" data-oid-shared="true">
                <span className="type-heading uppercase" data-oid="5a97fc6032" data-oid-shared="true">Off<br data-oid="21b5863940" data-oid-shared="true" />the grid.</span>
                <span className="relative mx-auto grid aspect-square w-full max-w-xs grid-cols-4 overflow-hidden" aria-hidden="true" data-oid="fb1ae2b2cf" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:c29e6323b3ae|element:span">
                  {Array.from({ length: 16 }, (_, cell) => (
                    <span key={cell} data-filled={(Math.floor(cell / 4) + cell % 4) % 2 === 0} className="aspect-square bg-transparent data-[filled=true]:bg-accent" data-oid="f74bfb54e5" data-oid-shared="true" />
                  ))}
                  <span className="pointer-events-none absolute inset-1/4 rounded-full border-8 border-foreground bg-accent" data-oid="b7276d5fad" data-oid-shared="true" />
                </span>
              </span>
            )}

            {study.id === "G—08" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-xl" data-oid="943672760b" data-oid-shared="true">
                <span className="type-label uppercase" data-oid="ccf1c88974" data-oid-shared="true">A study in character</span>
                <span className="type-display border-y border-current py-ds-xl text-center" data-oid="6c52e28da0" data-oid-shared="true">Rg</span>
                <span className="type-heading uppercase" data-oid="bb9f0f0479" data-oid-shared="true">Type<br data-oid="47375edfab" data-oid-shared="true" />matters.</span>
                <span className="type-label break-words" data-oid="7e6d252e9f" data-oid-shared="true">ABCDEFGHIJKLM<br data-oid="dbe2f0835c" data-oid-shared="true" />NOPQRSTUVWXYZ<br data-oid="592738ba37" data-oid-shared="true" />0123456789</span>
              </span>
            )}

            {study.id === "G—09" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-lg" data-oid="409cb6c3a1" data-oid-shared="true">
                <span className="relative mx-auto aspect-square w-full max-w-xs rounded-full border border-accent" aria-hidden="true" data-oid="139fc09b0a" data-oid-shared="true">
                  <span className="pointer-events-none absolute inset-ds-md rounded-full border border-accent" data-oid="c46725a98c" data-oid-shared="true" />
                  <span className="pointer-events-none absolute inset-ds-xl rounded-full border border-accent" data-oid="db8bf70ff5" data-oid-shared="true" />
                  <span className="pointer-events-none absolute inset-ds-2xl rounded-full border border-accent" data-oid="50b1252b06" data-oid-shared="true" />
                  <span className="pointer-events-none absolute inset-1/3 rounded-full bg-accent" data-oid="c453fe321a" data-oid-shared="true" />
                </span>
                <span className="type-heading uppercase" data-oid="2bcda9bb93" data-oid-shared="true">Frequency.</span>
                <span className="type-caption uppercase" data-oid="deea91cafd" data-oid-shared="true">Independent listening sessions</span>
              </span>
            )}

            {study.id === "G—10" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-xl" data-oid="dcd4e2af37" data-oid-shared="true">
                <span className="grid aspect-[4/3] grid-cols-6 gap-ds-md overflow-hidden" aria-hidden="true" data-oid="5d117530d4" data-oid-shared="true">
                  <span className="-skew-x-12 bg-accent" data-oid="bb5a9acad2" data-oid-shared="true" />
                  <span className="-skew-x-12 bg-accent" data-oid="db7effd330" data-oid-shared="true" />
                  <span className="-skew-x-12 bg-accent" data-oid="5dd753e1c8" data-oid-shared="true" />
                  <span className="-skew-x-12 bg-accent" data-oid="8231780415" data-oid-shared="true" />
                  <span className="-skew-x-12 bg-accent" data-oid="5104cc1fab" data-oid-shared="true" />
                  <span className="-skew-x-12 bg-accent" data-oid="8f2e13a145" data-oid-shared="true" />
                </span>
                <span className="type-heading uppercase" data-oid="49b28fd70a" data-oid-shared="true">Parallel<br data-oid="7efed5725a" data-oid-shared="true" />lines.</span>
              </span>
            )}

            {study.id === "G—11" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-xl" data-oid="25a2ea38ed" data-oid-shared="true">
                <span className="flex items-center justify-center py-ds-lg" aria-hidden="true" data-oid="c2e4b2734a" data-oid-shared="true">
                  <span className="aspect-square w-2/5 max-w-48 rounded-full bg-accent-foreground" data-oid="6f34ee76cf" data-oid-shared="true" />
                  <span className="-ml-ds-xl aspect-square w-2/5 max-w-48 rounded-full border-2 border-accent-foreground bg-accent" data-oid="f8bb53c5d7" data-oid-shared="true" />
                </span>
                <span className="type-heading text-center uppercase" data-oid="1504cc280a" data-oid-shared="true">Common ground.</span>
                <span className="type-caption text-center uppercase" data-oid="c8decc8799" data-oid-shared="true">Shared space / Independent minds</span>
              </span>
            )}

            {study.id === "G—12" && (
              <span className="mx-auto my-ds-md grid w-full max-w-lg -rotate-3 grid-cols-[1fr_auto] border border-accent shadow-xl" data-oid="021778c365" data-oid-shared="true">
                <span className="flex min-w-0 flex-col gap-ds-xl p-ds-lg" data-oid="d25a1e2d62" data-oid-shared="true">
                  <span className="type-label uppercase" data-oid="0c627b79e1" data-oid-shared="true">Admit one / Stay a little longer</span>
                  <span className="type-heading uppercase" data-oid="0c47d3fab9" data-oid-shared="true">After<br data-oid="182d69ef2c" data-oid-shared="true" />hours.</span>
                  <span className="type-label" data-oid="d66b1598e7" data-oid-shared="true">22:00 — LATE</span>
                </span>
                <span className="type-caption flex items-center border-l border-dashed border-accent p-ds-md uppercase [writing-mode:vertical-rl]" data-oid="78ad0a67cb" data-oid-shared="true">AH / Independent nights / 001</span>
              </span>
            )}

            {study.id === "G—13" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-xl" data-oid="f83459c78e" data-oid-shared="true">
                <span className="type-label uppercase" data-oid="438e8a26cb" data-oid-shared="true">Positive / Negative</span>
                <span className="type-display flex aspect-[3/4] items-center justify-center border border-accent" data-oid="daa2397e8e" data-oid-shared="true">&amp;</span>
                <span className="type-heading uppercase" data-oid="8114c0ea24" data-oid-shared="true">Counter<br data-oid="b2458d950c" data-oid-shared="true" />form.</span>
                <span className="type-caption uppercase" data-oid="1b7c85a411" data-oid-shared="true">What isn't there matters.</span>
              </span>
            )}

            {study.id === "G—14" && (
              <span className="mx-auto grid w-full max-w-xl -rotate-3 grid-cols-2 border border-accent-foreground/25 shadow-xl" data-oid="e4804c829d" data-oid-shared="true">
                <span className="flex min-w-0 flex-col justify-between gap-ds-xl bg-foreground p-ds-lg text-accent" data-oid="640c04f103" data-oid-shared="true">
                  <span className="type-heading uppercase" data-oid="eb7c61a9df" data-oid-shared="true">Field<br data-oid="055ea0199f" data-oid-shared="true" />notes.</span>
                  <span className="type-display" data-oid="aede51bdc7" data-oid-shared="true">01</span>
                  <span className="type-caption uppercase" data-oid="813507aafe" data-oid-shared="true">The everyday issue</span>
                </span>
                <span className="flex min-w-0 flex-col justify-between gap-ds-xl bg-accent p-ds-lg text-accent-foreground" data-oid="330a2db20b" data-oid-shared="true">
                  <span className="type-caption uppercase" data-oid="517edf4928" data-oid-shared="true">An index of small discoveries</span>
                  <SunMark className="w-full" />
                  <span className="type-label uppercase" data-oid="d63b801cba" data-oid-shared="true">Observe.<br data-oid="f0aa5230eb" data-oid-shared="true" />Collect.<br data-oid="4ab7909789" data-oid-shared="true" />Repeat.</span>
                </span>
              </span>
            )}

            {study.id === "G—15" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-xl" data-oid="8111f1e67a" data-oid-shared="true">
                <span className="mx-auto grid aspect-square w-full max-w-xs grid-cols-5 gap-ds-md" aria-hidden="true" data-oid="942d8b2ffc" data-oid-shared="true">
                  {Array.from({ length: 25 }, (_, dot) => (
                    <span key={dot} data-center={dot === 12} className="aspect-square scale-50 rounded-full bg-accent-foreground/50 data-[center=true]:scale-100 data-[center=true]:bg-accent-foreground" data-oid="2c193dfc9e" data-oid-shared="true" />
                  ))}
                </span>
                <span className="type-heading uppercase" data-oid="d5ad27955b" data-oid-shared="true">Soft signal.</span>
              </span>
            )}

            {study.id === "G—16" && (
              <span className="flex flex-1 flex-col justify-center gap-ds-xl" data-oid="13bfce16af" data-oid-shared="true">
                <span className="mx-auto flex aspect-square w-3/4 max-w-48 rotate-12 items-center justify-center border-2 border-accent" aria-hidden="true" data-oid="f32c74250f" data-oid-shared="true">
                  <ArrowUpRight className="size-24 -rotate-12" strokeWidth={1} data-oid="df980510d6" data-oid-shared="true" />
                </span>
                <span className="type-heading uppercase" data-oid="b6eeb336d2" data-oid-shared="true">A new<br data-oid="d2b8d94ba9" data-oid-shared="true" />angle.</span>
                <span className="type-caption uppercase" data-oid="de0dfbd2e1" data-oid-shared="true">Perspective changes everything.</span>
              </span>
            )}

            {study.id === "G—17" && (
              <span className="mx-auto flex w-4/5 max-w-sm rotate-3 flex-col gap-ds-lg border border-accent/30 bg-accent p-ds-lg text-accent-foreground shadow-xl" data-oid="8f5ea27733" data-oid-shared="true">
                <span className="type-caption border-b border-accent-foreground/30 pb-ds-md uppercase" data-oid="a05c621de9" data-oid-shared="true">Everyday objects / Considered design</span>
                <span className="type-display" data-oid="742a3face3" data-oid-shared="true">f/f</span>
                <span className="type-heading uppercase" data-oid="7c5364bc8c" data-oid-shared="true">Form &amp;<br data-oid="c79e37dcc0" data-oid-shared="true" />function.</span>
                <span className="type-caption border-t border-accent-foreground/30 pt-ds-md uppercase" data-oid="ebf0843e41" data-oid-shared="true">Object no. 01 / Made to be useful</span>
              </span>
            )}

            {study.id === "G—18" && (
              <span className="relative flex flex-1 items-center py-ds-xl" data-oid="6feca9813f" data-oid-shared="true">
                <span className="pointer-events-none absolute inset-ds-lg rotate-6 border-2 border-accent-foreground/50" aria-hidden="true" data-oid="c7d3cc9281" data-oid-shared="true" />
                <span className="type-heading relative bg-accent py-ds-md uppercase" data-oid="7e546e4f87" data-oid-shared="true">Outside<br data-oid="b4875b290c" data-oid-shared="true" />the<br data-oid="771e19f1f5" data-oid-shared="true" />lines.</span>
                <span className="type-caption relative ml-auto self-end uppercase" data-oid="84465c386e" data-oid-shared="true">An exhibition<br data-oid="2ef377971d" data-oid-shared="true" />of other ideas</span>
              </span>
            )}

            <span className="type-caption border-t border-current pt-ds-lg uppercase" data-oid="50d0e8a2a7" data-oid-shared="true" data-oid-instance-targetable="true">{study.caption}</span>
          </span>
        );

        function showProject() {
          openProject({
            title: study.title,
            preview: <div className="flex min-h-full" data-oid="08065b0b4f" data-oid-shared="true" data-oid-component-root="true">{artwork}</div>,
            notes: <>
              <p className="type-caption mt-ds-xl uppercase" data-oid="556cc24fee" data-oid-shared="true">Graphic design / Concept study</p>
              <h2 id="project-title" className="type-heading mt-ds-md break-words xl:font-display xl:text-display xl:font-extrabold xl:tracking-[var(--text-display--letter-spacing)]" data-oid="835f3d4d59" data-oid-shared="true">{study.title}</h2>
              <p id="project-description" className="type-body mt-ds-lg whitespace-pre-wrap text-accent/80" data-oid="8fb9c336dd" data-oid-shared="true">{study.description}</p>
              <dl className="my-ds-xl grid grid-cols-2 gap-ds-lg border-y border-accent/25 py-ds-lg" data-oid="6856f935dd" data-oid-shared="true">
                <div data-oid="8522646dd6" data-oid-shared="true"><dt className="type-caption uppercase text-accent/65" data-oid="a2187b5c6a" data-oid-shared="true">Format</dt><dd className="type-body mt-ds-xs" data-oid="e0b769030b" data-oid-shared="true">{study.format}</dd></div>
                <div data-oid="10f485ebfd" data-oid-shared="true"><dt className="type-caption uppercase text-accent/65" data-oid="42419df082" data-oid-shared="true">Project</dt><dd className="type-body mt-ds-xs" data-oid="eba9c9839c" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="expression:d7d45dea04c9|text">{study.id} / Self-initiated</dd></div>
              </dl>
            </>,
          });
        }

        return (
          <article key={study.id} data-graphic-project={study.id} data-project-index={index + 7} className={`flex min-w-0 flex-col ${study.className}`} data-oid="5f9f27bdf7" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
            <button type="button" aria-label={`Preview ${study.title}`} aria-haspopup="dialog" onClick={showProject} className="ds-button ds-button-secondary flex w-full flex-1 items-stretch whitespace-normal rounded-md border-0 bg-transparent p-0 text-left hover:translate-y-0 hover:bg-transparent focus-visible:outline-accent-foreground" data-oid="506617d43f" data-oid-shared="true" data-oid-instance-targetable="true">
              {artwork}
            </button>
            <div className="mt-ds-lg flex items-start justify-between gap-ds-md" data-oid="03f0a0b2b8" data-oid-shared="true" data-oid-instance-targetable="true">
              <div className="min-w-0" data-oid="4d3e8abf42" data-oid-shared="true" data-oid-instance-targetable="true">
                <h3 className="type-heading" data-oid="5eba1aa7e8" data-oid-shared="true" data-oid-instance-targetable="true"><button type="button" aria-haspopup="dialog" onClick={showProject} className="ds-button ds-button-secondary type-heading min-h-0 justify-start whitespace-normal rounded-none border-0 bg-transparent p-0 text-left text-inherit hover:translate-y-0 hover:bg-transparent hover:text-inherit hover:underline focus-visible:outline-accent-foreground" data-oid="1b0a8f23ba" data-oid-shared="true" data-oid-instance-targetable="true">{study.title}</button></h3>
                <p className="type-caption mt-ds-sm uppercase text-accent-foreground/70" data-oid="53ceec6a10" data-oid-shared="true" data-oid-instance-targetable="true">{study.format}</p>
              </div>
              <span className="type-caption shrink-0 pt-ds-sm" data-oid="2fab807908" data-oid-shared="true" data-oid-instance-targetable="true">{study.id}</span>
            </div>
          </article>
        );
      })}
    </>
  );
}
