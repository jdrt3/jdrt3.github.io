import type { CSSProperties, ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

// Keep the additional case-study copy project-specific and independently editable.
const projectDetails: Record<string, {idea: string;direction: string;}> = {
  '“Eyes Open” Music Video': {
    idea: "THORN’s “Eyes Open” brings music and visual storytelling into the same space. The track is the starting point: its feeling gives the images a context, while the longer music-video format leaves room for a visual story to develop beyond a single moment or promotional hook.",
    direction: "The relationship between a cut and a musical phrase is the focus here. Watch the complete edit to explore how the images sit alongside the song, where the sequence changes pace, and how individual moments contribute to the feeling of the piece as a whole."
  },
  "Live Session Podcast EP. 1": {
    idea: "The first in-person episode for Dad Squad Solutions brings together two pastors from their individual churches. Unlike a short promotional edit, the conversation is the subject. The full-length format gives each voice room and lets the exchange unfold in its own context.",
    direction: "Clarity and continuity provide the lens for this project. The larger player makes room to follow the discussion rather than just sample it. Consider how the flow between speakers, the space around an answer and the overall sequence shape the experience of watching a conversation."
  },
  "City in Blue": {
    idea: "Urban geometry becomes the subject of this brand-film concept. Architectural details and everyday structures offer a way to look at a familiar city differently, finding a visual rhythm in its lines, surfaces and spaces rather than relying on a conventional destination story.",
    direction: "Precise framing, layered sound and a distinctly blue point of view define the direction. The concept considers both landscape and portrait delivery: how a composition holds its character in a wide frame, and how a tighter crop can shift attention toward an individual detail."
  },
  "RedBull Case Study": {
    idea: "This edutainment piece for Burnning Concept centers on RedBull’s branding and marketing. The subject is not simply a product; it is the identity and communication around it. A vertical case-study format creates space to introduce that subject as a focused, accessible short-form story.",
    direction: "The central balance is between explanation and momentum. View the complete reel to consider how information is introduced, how the sequence carries the subject forward, and how the portrait frame supports an idea that needs to be understood as well as noticed."
  },
  "Storefront Reveal": {
    idea: "A storefront reveal gives Crustie Boy a specific moment to share: the introduction of a physical place. The vertical social format keeps that moment close and direct, letting the storefront itself be the focus rather than asking the viewer to follow a longer brand narrative.",
    direction: "Anticipation and reveal are useful ways to read this edit. Watch how the sequence leads into the storefront and how the portrait composition directs attention. The complete reel preserves the context around the reveal, so its setup and arrival can be viewed together."
  },
  "Swing Trading Promo": {
    idea: "This short-form promotion introduces Fullport University’s swing trading content in a social-first format. The focus is the subject and its presentation: giving a viewer a clear entry point into the content without turning a compact promotional piece into a full-length lesson.",
    direction: "The 9:16 frame sets a focused viewing area for the message. Explore the complete promo to look at its information flow, the relationship between each moment and the next, and how a short edit can establish context while keeping the central subject easy to follow."
  },
  '“Adjustment” Song Promo': {
    idea: "THORN’s “Adjustment” moves into a portrait-format companion piece. A song promo has a different scope from a full music video: it offers a short encounter with the track, using the relationship between sound and image to introduce its feeling within a compact social format.",
    direction: "The song remains the reference point for the edit. Watch the complete piece to explore how a musical moment is framed for vertical viewing, how the sequence establishes a mood, and how a short excerpt can stand on its own while pointing back to the track."
  },
  "Reel 05": {
    idea: "The fifth film in the vertical reels collection is presented here as a complete short-form edit. Viewing it independently gives the piece more room than its carousel preview, keeping the original portrait composition intact and allowing the sequence to be followed from beginning to end.",
    direction: "Use the full player to look beyond a single preview frame. The pacing of the opening, the progression through the middle and the final moment can be considered together, with the 9:16 format keeping the experience focused on the short-form composition."
  },
  'Crustie Boy "Make it Fizzy"': {
    idea: "“Make it Fizzy” turns a Crustie Boy promotional message into a looping motion piece. Movement is part of how the idea is communicated, not simply a frame around it. The portrait format gives the animation a compact stage while the repeat invites a closer look at its timing.",
    direction: "Timing, movement and transitions are the points of focus. Follow the animation through a complete cycle, then look at how its ending relates to its opening. The larger preview keeps the original composition visible and provides controls for returning to a particular moment."
  },
  "Dofann Cheese Motion Logo": {
    idea: "This motion-logo study considers what happens when a brand identity moves from a static mark into a sequence. Recognition remains the anchor, while the animated reveal introduces a sense of time and gives the identity an opportunity to express character through movement.",
    direction: "The reveal and its transitions form the core of the study. Watch a full loop to explore the relationship between movement and the final identity, then use the player controls to revisit individual moments without losing the context of the complete animation."
  },
  "Bad Boy Pepperoni Promo": {
    idea: "Crustie Boy’s Bad Boy Pepperoni takes on a Halloween theme in this animated promotion. The seasonal context provides the starting point, while the portrait format keeps the piece suited to a compact social presentation. The animation brings the product message into that specific mood.",
    direction: "The full preview offers a closer look at the sequence rather than a single still. Explore how the promotional message and Halloween theme sit together over time, and use the looping playback and timeline controls to return to the transitions that connect the piece."
  },
  "In Good Orbit": {
    idea: "Connection is the starting point for this geometric title-sequence concept. Circles suggest paths, shared centers and relationships, creating a visual language from a small set of familiar forms. The styleframe establishes the idea before it becomes a more developed sequence.",
    direction: "A minimal vocabulary of circles and lines gives the concept its structure. The emphasis is on how those forms relate: where paths cross, how scale establishes focus, and how a static arrangement can suggest trajectories and rhythms without needing a complicated illustration."
  }
};

export function VideoProjectDetailView({ title, notes, preview }: {title: string;notes: ReactNode;preview?: ReactNode;}) {
  const detail = projectDetails[title];

  return (
    <article className="p-ds-lg md:p-ds-2xl 2xl:p-ds-3xl" data-oid="d5231743c4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:b1dd2a77a02e|element:footer">
      <div className="grid items-center gap-ds-xl lg:grid-cols-12 lg:gap-ds-2xl 2xl:gap-ds-3xl" data-oid="34fd5f1db7" data-oid-text-editable="false" data-oid-text-source="expression:40881e67fdf3|element:div">
        {preview &&
        <figure aria-label={`${title} full project preview`} className="min-w-0 overflow-hidden rounded-md border border-border bg-card lg:col-span-7" data-oid="d197594176">
            <div className="flex min-w-0 items-center justify-center bg-background" data-oid="17c88b4b85">{preview}</div>
            <figcaption className="type-caption border-t border-border px-ds-lg py-ds-md uppercase text-muted-foreground" data-oid="7c2e755f42">01 / Full project preview</figcaption>
          </figure>
        }
        <div data-has-preview={Boolean(preview)} className="min-w-0 lg:col-span-12 lg:data-[has-preview=true]:col-span-5" data-oid="9ceeed0409" data-oid-text-editable="false" data-oid-text-source="element:div|expression:81abd5b1ca4b">
          <div className="max-w-3xl" style={{ "--accent": "var(--foreground)" } as CSSProperties} data-oid="9bad206645">{notes}</div>
          {detail && <p className="type-caption mt-ds-xl flex items-center gap-ds-md uppercase text-muted-foreground" data-oid="802375e5c1"><ArrowDown className="size-4 shrink-0" aria-hidden="true" data-oid="6cbf1b0592" />Explore the thinking behind the work</p>}
        </div>
      </div>

      {detail &&
      <section aria-labelledby="video-concept-heading" className="mt-ds-2xl grid gap-ds-xl border-t border-border pt-ds-xl lg:mt-ds-3xl lg:grid-cols-12 lg:gap-ds-2xl" data-oid="28c38870e3">
          <div className="lg:col-span-3" data-oid="7ea3ffc017">
            <p className="type-caption uppercase text-primary" data-oid="07b99d20af">02 / Behind the project</p>
            <h3 id="video-concept-heading" className="type-heading mt-ds-md" data-oid="0a979e5f4e">Beyond<br data-oid="1b0c7ccd59" />the final frame.</h3>
          </div>
          <div className="min-w-0 lg:col-span-4" data-oid="e860c13c4a">
            <h4 className="type-label uppercase text-foreground" data-oid="271d25fe34" style={{ fontFamily: "Montserrat", color: "#ff8000" }}>{"CREATIVE DIRECTION"}</h4>
            <p className="type-body mt-ds-lg max-w-prose text-muted-foreground" data-oid="bfdbbaec50" style={{ fontFamily: "Montserrat" }}>{"This edutainment piece for Burnning Concept centers on RedBull’s branding and marketing. The subject is not simply a product; it is the identity and communication around it. The best way for this reel to tell that story was to match the vibe and energy that reflects Red Bull; adrenaline-driven and bold."}</p>
          </div>
          <div className="min-w-0 lg:col-span-5" data-oid="b255d28b90">
            <h4 className="type-label uppercase text-foreground" data-oid="2378ed076d" style={{ fontFamily: "Montserrat", color: "#ff8000" }}>{"THINGS TO CONSIDER NEXT TIME"}</h4>
            <p className="type-body mt-ds-lg max-w-prose text-muted-foreground" data-oid="2f6756f730" style={{ fontFamily: "Montserrat" }}>{"While the presentation of the content was exciting to execute, looking back on this project has revealed many areas of improvement. Despite it being an informative case study, it didn't have an exact problem or gap that was worth discussing. Had I factored that, I would have made this reel not only a piece of entertaining content but also a demo piece for our target clients to believe in our expertise."}</p>
          </div>
        </section>
      }

      <footer className="mt-ds-2xl flex flex-wrap items-center justify-between gap-ds-xl border-t border-border pt-ds-xl lg:mt-ds-3xl" data-oid="892751b1ca">
        <div data-oid="e52a213b08">
          <p className="type-caption uppercase text-primary" data-oid="9863d9402d">Have something in mind?</p>
          <h3 className="type-heading mt-ds-md" data-oid="ec810256c5">Let’s bring your story to life.</h3>
        </div>
        <a href={`mailto:johndartisan@gmail.com?subject=${encodeURIComponent(`Let's make something like ${title}`)}`} className="ds-button ds-button-primary gap-ds-xl whitespace-normal text-left" data-oid="0947e4c2d0">Let’s make something together <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" data-oid="0225e146f6" /></a>
      </footer>
    </article>);

}