import type { CSSProperties, ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SunMark } from "./SunMark";

const conceptNotes: Record<string, { idea: string; direction: string }> = {
  "Less, but Louder": {
    idea: "The starting point is a contradiction: make something quieter that still demands attention. Instead of layering on more visual information, the poster reduces the message to a few essential ingredients. The open space is part of the composition, giving the words enough room to feel deliberate rather than crowded.",
    direction: "One blue, one expressive typographic voice and a recurring sun mark hold the concept together. The stacked message establishes a strong reading order, while smaller annotations provide a second, slower layer of discovery. The studies below explore how that same visual language can shift between a statement and a detail.",
  },
  "Sol Studio": {
    idea: "An independent studio needs an identity with enough character to stand alone and enough restraint to sit beside its work. This concept uses an optimistic symbol and a direct wordmark as its two anchors, keeping the identity recognizable without letting it overwhelm the message.",
    direction: "The sun can work as a signature, a standalone emblem or a supporting detail. Reversing the blue and light surfaces creates contrast across stationery, while consistent alignment and generous margins keep the different applications part of one family.",
  },
  "Good Form": {
    idea: "Letterforms become the subject rather than simply a way of delivering information. The concept invites a closer look at proportion, internal space and the relationship between individual characters, treating typography as both a practical system and an expressive material.",
    direction: "Visible construction lines give the large characters a framework. Smaller specimen text changes the reading pace and shows the same forms at a more functional scale. The limited palette keeps attention on shape, rhythm and the contrast between the two.",
  },
  "Open Pages": {
    idea: "A journal about art and culture should leave room for curiosity. This editorial concept contrasts a bold opening gesture with quieter supporting information, using the spread itself to establish a rhythm between looking, reading and pausing.",
    direction: "Issue numbers, short captions and generous margins create a clear hierarchy. The blue and light pages act as complementary surfaces, giving each side its own character while preserving a consistent grid across the publication.",
  },
  "Daybreak": {
    idea: "The everyday ritual of making coffee becomes the starting point for a brighter packaging identity. The concept aims to feel immediately recognizable on the shelf, then reward a closer look with clear, useful product information.",
    direction: "The rising-sun motif and stacked name form the primary graphic language. Supporting labels sit beneath a simple dividing rule so roast and product details remain easy to find. A restrained palette lets the silhouette, typography and information hierarchy do the work.",
  },
  "In the Loop": {
    idea: "Connection is the central idea: different people, creative disciplines and experiences meeting in one place. The interlocking circles express that relationship without depending on a complicated illustration or a long explanation.",
    direction: "Large blue fields make the identity immediate, while the loop symbol provides a flexible focal point. Compact event labels sit alongside more expressive statements, creating a system that can move between a poster, an announcement and a festival pass.",
  },
  "Off the Grid": {
    idea: "A grid can be a starting point rather than a restriction. This study sets up a clear modular order, then introduces a single interruption to question how much disruption a composition needs before its personality changes.",
    direction: "The checkerboard establishes repetition and predictability. The oversized circular form breaks that rhythm, giving the eye somewhere to land. The surrounding typography stays direct so the tension between order and interruption remains the focus.",
  },
  "Type Matters": {
    idea: "A single letter contains enough character to lead an entire composition. This specimen concept brings that personality forward, encouraging the viewer to notice details that usually disappear into a line of text.",
    direction: "An oversized pair of letterforms creates the first impression. Alphabet samples and small annotations provide context at a different scale, turning the poster into both a graphic statement and a closer examination of the type.",
  },
  "Frequency": {
    idea: "Sound is invisible, but its rhythm can become a visual language. This listening-session identity translates repetition and resonance into a simple set of concentric forms, keeping the concept open enough to suggest different sounds and moods.",
    direction: "Circular lines establish a pulse while a dark field gives them room to resonate. Technical-style labels ground the abstract graphic in an event context, balancing atmosphere with a clear information hierarchy.",
  },
  "Parallel Lines": {
    idea: "Movement does not always need an image or an animation. This print study explores how a repeated line can create energy through direction, density and the spaces left between each mark.",
    direction: "A consistent diagonal establishes the composition's rhythm. Changes in spacing create emphasis without introducing a new shape, while restrained typography acts as a quiet counterpoint to the graphic field.",
  },
  "Common Ground": {
    idea: "A neighborhood creative space is defined by the people and ideas that meet there. The identity uses overlapping forms as a simple metaphor for shared space, collaboration and the possibilities that exist between different perspectives.",
    direction: "The intersection becomes the central graphic gesture. A direct wordmark and open composition keep the concept approachable, with a small set of reusable elements that can adapt to different community messages.",
  },
  "After Hours": {
    idea: "A ticket can be more than a way into an event; it can carry its atmosphere. This concept treats the format as a small collectible, using a clear time-based message to capture the feeling of hours set aside for something different.",
    direction: "An oversized time stamp leads the hierarchy. A perforation-inspired divider separates the expressive area from practical information, borrowing the structure of a physical ticket while keeping the graphic language minimal.",
  },
  "Counterform": {
    idea: "The space inside a character can be as expressive as its outline. This study isolates an ampersand to shift attention between the visible letterform and the negative shapes that make it recognizable.",
    direction: "An oversized character is framed like an object. The restrained surroundings give its curves and internal spaces room to register, while the smaller supporting type brings the composition back to the scale of reading.",
  },
  "Field Notes": {
    idea: "An editorial collection can turn ordinary observations into something worth revisiting. This concept pairs an assertive opening with a quieter index, exploring how a publication can guide attention without filling every available space.",
    direction: "The two-page structure creates a deliberate change of pace. Strong cover typography introduces the subject, while smaller labels, measured alignment and generous margins organize the supporting material into an accessible sequence.",
  },
  "Soft Signal": {
    idea: "A recognizable identity does not always need a complicated mark. This digital study explores how a small family of repeated dots can create a distinct signal through a simple shift in scale.",
    direction: "The modular pattern provides consistency, and a larger focal element introduces hierarchy. The system stays deliberately restrained so it can retain its character when cropped, repeated or adapted to different digital formats.",
  },
  "New Angle": {
    idea: "A small shift in perspective can change how a familiar composition feels. This campaign concept makes that idea visible through a rotated frame and a clear directional gesture, inviting a second look rather than explaining everything at once.",
    direction: "The angled frame introduces tension against the page, while a single arrow establishes movement. Supporting type remains controlled, giving the composition an intentional balance between a stable structure and an unexpected interruption.",
  },
  "Form & Function": {
    idea: "Packaging should help people understand an object as well as make it desirable. This concept brings utility and graphic character together, treating the product label as a carefully organized piece of communication.",
    direction: "A distinctive monogram creates recognition, while a clear label structure gives practical information its own place. Consistent spacing and a limited palette keep the system flexible without losing the considered quality of each application.",
  },
  "Outside the Lines": {
    idea: "An exhibition of experimental work needs a visual language that feels willing to challenge its own boundaries. This identity concept uses a recognizable frame as the starting point, then lets the typographic statement move beyond it.",
    direction: "Controlled misalignment creates the sense of breaking out rather than falling apart. The geometric structure provides contrast for the expressive type, keeping the concept coherent even as the composition pushes against its limits.",
  },
};

function LessButLouderExhibits() {
  return (
    <section aria-labelledby="graphic-studies-heading" className="mt-ds-2xl border-t border-border pt-ds-xl lg:mt-ds-3xl" data-oid="196d9bce37" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mb-ds-xl flex flex-wrap items-end justify-between gap-ds-lg" data-oid="d7fb515b12">
        <div data-oid="79633031b6">
          <p className="type-caption uppercase text-accent" data-oid="01f2d67882">02 / Concept explorations</p>
          <h3 id="graphic-studies-heading" className="type-heading mt-ds-md" data-oid="65fd02dda0">One idea. More room to explore.</h3>
        </div>
        <p className="type-caption max-w-sm uppercase text-muted-foreground" data-oid="c38443d4a3">Layout studies / An expanded look at the same visual language</p>
      </div>
      <div className="grid items-start gap-ds-xl lg:grid-cols-12" data-oid="220b82afc2">
        <figure className="min-w-0 lg:col-span-7" data-oid="8365e4303c">
          <div className="flex min-h-[calc(var(--ds-space-3xl)*4)] flex-col justify-between gap-ds-2xl overflow-hidden rounded-md bg-accent p-ds-lg text-accent-foreground sm:p-ds-xl lg:p-ds-2xl" data-oid="5d5312270f">
            <p className="type-caption border-b border-current pb-ds-md uppercase" data-oid="fce44d7fb2">Less, but Louder / Alternate composition</p>
            <p className="type-heading uppercase xl:font-display xl:text-display xl:font-extrabold xl:tracking-[var(--text-display--letter-spacing)]" data-oid="88edaf139e">Less noise.<br data-oid="5e1272c7a8" />More meaning.</p>
            <div className="flex items-end justify-between gap-ds-lg" data-oid="92eb286c49">
              <p className="type-label max-w-xs uppercase" data-oid="8f788bd130">A little less.<br data-oid="220d8dc497" />A lot more.</p>
              <SunMark className="size-24 shrink-0 lg:size-40" />
            </div>
          </div>
          <figcaption className="type-caption mt-ds-md text-muted-foreground" data-oid="6d76a09344">01 / A landscape study: the message opens up, with the same single-color restraint.</figcaption>
        </figure>
        <figure className="min-w-0 lg:col-span-5" data-oid="26e8f341b0">
          <div className="flex min-h-[calc(var(--ds-space-3xl)*4)] flex-col justify-between gap-ds-2xl overflow-hidden rounded-md border border-accent/30 bg-foreground p-ds-lg text-accent sm:p-ds-xl lg:p-ds-2xl" data-oid="4f1119a490">
            <p className="type-caption border-b border-accent/30 pb-ds-md uppercase" data-oid="276c409d80">Less, but Louder / Detail study</p>
            <SunMark className="mx-auto aspect-square w-3/5 max-w-sm" />
            <div className="border-t border-accent/30 pt-ds-lg" data-oid="f480108709">
              <p className="type-heading" data-oid="6608bba40b">A small mark.<br data-oid="a7488e770c" />A strong impression.</p>
              <p className="type-caption mt-ds-lg uppercase" data-oid="d9dd2e7b4f">Symbol / Negative space / Contrast</p>
            </div>
          </div>
          <figcaption className="type-caption mt-ds-md text-muted-foreground" data-oid="3da4f289fb">02 / A closer look at the sun motif and the breathing room around it.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function GraphicProjectDetailView({ title, notes, preview }: { title: string; notes: ReactNode; preview?: ReactNode }) {
  const concept = conceptNotes[title];

  return (
    <article className="p-ds-lg md:p-ds-2xl 2xl:p-ds-3xl" data-oid="cffcbc35f5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:33f8e2754752|expression:d4a682aee14b|element:footer">
      <div className="grid items-stretch gap-ds-xl lg:grid-cols-12 lg:gap-ds-2xl 2xl:gap-ds-3xl" data-oid="c9b3b323fc" data-oid-text-editable="false" data-oid-text-source="expression:b0750ae04efc|element:div">
        {preview && (
          <figure aria-label={`${title} main artwork`} className="grid min-w-0 overflow-hidden rounded-md bg-card lg:col-span-7" data-oid="1150d6d388">
            {preview}
          </figure>
        )}
        <div className="flex min-w-0 flex-col justify-center lg:col-span-5" data-oid="5deb267ffc">
          <div className="max-w-3xl" style={{ "--accent": "var(--foreground)" } as CSSProperties} data-oid="fc7e01a7a2">{notes}</div>
          <p className="type-caption mt-ds-xl flex items-center gap-ds-md uppercase text-muted-foreground" data-oid="48691e9464"><ArrowDown className="size-4 shrink-0" aria-hidden="true" data-oid="3bb40514e4" />Explore the concept below</p>
        </div>
      </div>

      {concept && (
        <section aria-labelledby="graphic-concept-heading" className="mt-ds-2xl grid gap-ds-xl border-t border-border pt-ds-xl lg:mt-ds-3xl lg:grid-cols-12 lg:gap-ds-2xl" data-oid="59b0677a8c">
          <div className="lg:col-span-3" data-oid="ed53186ece">
            <p className="type-caption uppercase text-accent" data-oid="26a0ddf749">01 / Behind the design</p>
            <h3 id="graphic-concept-heading" className="type-heading mt-ds-md" data-oid="c13831d4c8">The thinking<br data-oid="263b47aed3" />behind the work.</h3>
          </div>
          <div className="min-w-0 lg:col-span-4" data-oid="9751847bef">
            <h4 className="type-label uppercase text-foreground" data-oid="bbf4e76b54">The idea</h4>
            <p className="type-body mt-ds-lg max-w-prose text-muted-foreground" data-oid="c2edda3b92">{concept.idea}</p>
          </div>
          <div className="min-w-0 lg:col-span-5" data-oid="75cbf28f24">
            <h4 className="type-label uppercase text-foreground" data-oid="ee89162b64">Visual direction</h4>
            <p className="type-body mt-ds-lg max-w-prose text-muted-foreground" data-oid="995d9bba9a">{concept.direction}</p>
          </div>
        </section>
      )}

      {title === "Less, but Louder" && <LessButLouderExhibits />}

      <footer className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-xl border-t border-border pt-ds-xl lg:mt-ds-3xl" data-oid="c277351c43">
        <div data-oid="69d2447600">
          <p className="type-caption uppercase text-accent" data-oid="ac900ef2db">Have something in mind?</p>
          <h3 className="type-heading mt-ds-md" data-oid="5e053b8c67">Let’s give your idea a form.</h3>
        </div>
        <a href={`mailto:johndartisan@gmail.com?subject=${encodeURIComponent(`Let's make something like ${title}`)}`} className="ds-button ds-button-primary gap-ds-xl whitespace-normal text-left" data-oid="71448356ff">Let’s make something together <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" data-oid="f48fc8f3dd" /></a>
      </footer>
    </article>
  );
}
