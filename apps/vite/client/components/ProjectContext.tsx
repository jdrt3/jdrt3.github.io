import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";

type Project = {
  title: string;
  discipline: string;
  format: string;
  description: string;
  preview?: ReactNode;
  status?: string;
  appearance?: "video";
};

const ProjectContext = createContext<(project: Project) => void>(() => {});

export function useProject() {
  return useContext(ProjectContext);
}

export function ProjectProvider({ children }: {children: ReactNode;}) {
  const [project, setProject] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!project || !dialog.current) return;
    dialog.current.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {document.body.style.overflow = previousOverflow;};
  }, [project]);

  function closeProject() {
    dialog.current?.close();
    setProject(null);
  }

  return (
    <ProjectContext.Provider value={setProject}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        aria-describedby="project-description"
        data-has-preview={Boolean(project?.preview)}
        data-video={project?.appearance === "video"}
        onClose={() => setProject(null)}
        onClick={(event) => {if (event.target === event.currentTarget) closeProject();}}
        className="sol-project-dialog fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_var(--ds-space-xl))] max-w-2xl overflow-y-auto overscroll-contain rounded-[calc(var(--radius-xl)*4)] border border-accent bg-foreground p-ds-lg text-accent backdrop:bg-accent/60 backdrop:backdrop-blur-sm data-[has-preview=true]:max-w-6xl data-[video=true]:bg-background data-[video=true]:[--accent:var(--foreground)] data-[video=true]:backdrop:bg-background/80 md:p-ds-xl" data-oid="f12b4521d2">
        
        {project &&
        <>
            <div className="flex items-center justify-between gap-ds-md border-b border-accent/25 pb-ds-lg max-lg:sticky max-lg:top-0 max-lg:z-10 max-lg:bg-inherit" data-oid="5c3ced946c">
              <p className="type-label uppercase" data-oid="1c722556f8">Sol / Project notes</p>
              <button type="button" onClick={closeProject} data-video={project.appearance === "video"} className="ds-button ds-button-secondary shrink-0 border-accent/30 bg-transparent text-accent hover:bg-accent hover:text-foreground data-[video=true]:hover:text-background focus-visible:outline-accent max-lg:min-h-12 max-lg:min-w-12" aria-label="Close project" data-oid="2674a0de42">
                <X className="size-5" data-oid="7497b62daf" />
              </button>
            </div>
            <div data-has-preview={Boolean(project.preview)} className="data-[has-preview=true]:mt-ds-xl data-[has-preview=true]:grid data-[has-preview=true]:gap-ds-xl lg:data-[has-preview=true]:grid-cols-12" data-oid="ed21bba832" data-oid-text-editable="false" data-oid-text-source="expression:11b6703171a7|element:div">
            {project.preview &&
            <figure className="min-w-0 overflow-hidden rounded-[calc(var(--radius-xl)*4)] lg:col-span-7" aria-label={`${project.title} project preview`} data-oid="bed87c37c1">
                {project.preview}
              </figure>
            }
            <div data-has-preview={Boolean(project.preview)} className="min-w-0 lg:data-[has-preview=true]:col-span-5 lg:data-[has-preview=true]:self-center" data-oid="a54bcf448f" data-oid-text-editable="false" data-oid-text-source="element:p|element:h2|element:p|element:dl|expression:d4bef79b375c|element:a">
            <p className="type-caption mt-ds-xl uppercase" data-oid="b40a1ff9a2">{project.discipline}</p>
            <h2 id="project-title" className="type-heading mt-ds-md" data-oid="d462bb285e">{project.title}</h2>
            <p id="project-description" className="type-body mt-ds-lg text-accent/80" data-oid="a017ac2f66">{"The music video for THORN’s “Eyes Open.” Created with a mixture of videography, post-production editing and AI tools such as Higgsfield.   "}</p>
            <dl className="my-ds-xl grid grid-cols-2 gap-ds-lg border-y border-accent/25 py-ds-lg" data-oid="1ab7d2bf3b">
              <div data-oid="4443be6fb5"><dt className="type-caption uppercase text-accent/65" data-oid="80b58c012c">Format</dt><dd className="type-body mt-ds-xs" data-oid="3e644d7cb6">{project.format}</dd></div>
              <div data-oid="60f1171aa7"><dt className="type-caption uppercase text-accent/65" data-oid="330c1aa9f4">{"TOOLS USED"}</dt><dd className="type-body mt-ds-xs" data-oid="12a202b12b" style={{ whiteSpace: "pre-wrap" }}>{"Premiere\nHiggsfield\nAfter Effects"}</dd></div>
            </dl>
            {!project.preview && <div className="border-l-2 border-accent bg-accent/5 p-ds-lg" data-oid="a7ad3e7c82">
              <p className="type-label" data-oid="4c8afb375b">The full story is coming.</p>
              <p className="type-body mt-ds-sm text-accent/75" data-oid="e117090970">This concept is a place for a future project. Final imagery, films and process notes will live here.</p>
            </div>}
            <a href={`mailto:hello@alexrivera.studio?subject=${encodeURIComponent(`Let's make something like ${project.title}`)}`} data-video={project.appearance === "video"} className="ds-button ds-button-primary mt-ds-xl bg-accent text-foreground hover:bg-accent/90 data-[video=true]:text-background focus-visible:outline-accent max-sm:min-h-12 max-sm:w-full max-sm:justify-between max-sm:whitespace-normal max-sm:text-left" data-oid="31d98a4e03">
              Let's make something together <ArrowUpRight className="size-4 shrink-0" data-oid="8906684057" />
            </a>
            </div>
            </div>
          </>
        }
      </dialog>
    </ProjectContext.Provider>);

}