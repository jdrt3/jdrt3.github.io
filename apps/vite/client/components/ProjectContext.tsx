import { createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { CrtOverlay } from "./CrtOverlay";
import { GraphicProjectDetailView } from "./GraphicProjectDetailView";

type Project = {
  title: string;
  notes: ReactNode;
  preview?: ReactNode;
  appearance?: "video" | "graphic";
};

const ProjectContext = createContext<(project: Project) => void>(() => {});
export function useProject() { return useContext(ProjectContext); }
export function useGraphicProject() {
  const openProject = useProject();
  return (project: Omit<Project, "appearance">) => openProject({ ...project, appearance: "graphic" });
}

export function ProjectProvider({ children }: { children: ReactNode }) {
  const [project, setProject] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!project || !dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.scrollTop = 0;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [project]);
  function closeProject() {
    dialog.current?.close();
    setProject(null);
  }
  return (
    <ProjectContext.Provider value={setProject}>
      {children}
      <dialog ref={dialog} aria-label={project?.title || "Project preview"} aria-describedby="project-description" data-has-preview={Boolean(project?.preview)} data-expanded={project?.appearance === "graphic"} onClose={() => setProject(null)} onClick={(event) => { if (event.target === event.currentTarget) closeProject(); }} className="sol-project-dialog fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%_-_var(--ds-space-xl))] max-w-2xl overflow-y-auto overscroll-contain rounded-lg border border-border bg-background p-ds-lg text-foreground backdrop:bg-background/80 backdrop:backdrop-blur-md data-[has-preview=true]:data-[expanded=false]:max-w-6xl data-[expanded=true]:h-[calc(100dvh_-_var(--ds-space-xl))] data-[expanded=true]:max-h-[calc(100dvh_-_var(--ds-space-xl))] data-[expanded=true]:max-w-none data-[expanded=true]:p-0 md:p-ds-xl md:data-[expanded=true]:p-0" data-oid="cf775bf87b">
        {project && <>
          <CrtOverlay layer="preview" />
          <div data-expanded={project.appearance === "graphic"} className="flex items-center justify-between gap-ds-md border-b border-border pb-ds-lg data-[expanded=true]:sticky data-[expanded=true]:top-0 data-[expanded=true]:z-20 data-[expanded=true]:bg-background data-[expanded=true]:p-ds-lg md:data-[expanded=true]:px-ds-2xl 2xl:data-[expanded=true]:px-ds-3xl" data-oid="c44a2aff99">
            <p className="type-label uppercase text-muted-foreground" data-oid="248a52d0ad"><span className="text-primary" data-oid="9d524e7c47">SOL</span> / Project notes</p>
            <button autoFocus type="button" onClick={closeProject} className="ds-button ds-button-secondary size-12 shrink-0 border-border bg-transparent p-ds-sm text-foreground hover:bg-muted hover:text-foreground" aria-label="Close project" data-oid="f4f146c63d"><X className="size-5" data-oid="4b0f6e18f7" /></button>
          </div>
          {project.appearance === "graphic" ? <GraphicProjectDetailView title={project.title} notes={project.notes} preview={project.preview} /> : <div data-has-preview={Boolean(project.preview)} className="data-[has-preview=true]:mt-ds-xl data-[has-preview=true]:grid data-[has-preview=true]:gap-ds-xl lg:data-[has-preview=true]:grid-cols-12" data-oid="df3c44ec6f" data-oid-text-editable="false" data-oid-text-source="expression:cf8d0d3830cf|element:div">
            {project.preview && <figure className="min-w-0 overflow-hidden rounded-md lg:col-span-7 lg:self-center" aria-label={`${project.title} project preview`} data-oid="ae93c4c4b2">{project.preview}</figure>}
            <div data-has-preview={Boolean(project.preview)} className="min-w-0 lg:data-[has-preview=true]:col-span-5 lg:data-[has-preview=true]:self-center" data-oid="52941c6b6e">
              <div style={{ "--accent": "var(--foreground)" } as CSSProperties} data-oid="3d491c7be3">{project.notes}</div>
              <a href={`mailto:hello@johnartie.work?subject=${encodeURIComponent(`Let's make something like ${project.title}`)}`} className="ds-button ds-button-primary mt-ds-lg w-full justify-between gap-ds-md py-ds-md whitespace-normal text-left" data-oid="6125f4c544">Let’s make something together <ArrowUpRight className="size-4 shrink-0" data-oid="b577c56c97" /></a>
            </div>
          </div>}
        </>}
      </dialog>
    </ProjectContext.Provider>
  );
}
