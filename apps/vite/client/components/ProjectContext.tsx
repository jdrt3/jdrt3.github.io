import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { CrtOverlay } from "./CrtOverlay";
import { GraphicProjectDetailView } from "./GraphicProjectDetailView";
import { VideoProjectDetailView } from "./VideoProjectDetailView";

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
  const opener = useRef<HTMLElement | null>(null);
  const backdropPress = useRef(false);
  const isOpen = project !== null;
  const openProject = useCallback((next: Project) => {
    if (!dialog.current?.open) {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    setProject(next);
  }, []);
  useEffect(() => {
    const modal = dialog.current;
    if (!isOpen || !modal) return;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (modal.open) modal.close();
      document.body.style.overflow = previousOverflow;
      if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
    };
  }, [isOpen]);
  function closeProject() {
    dialog.current?.close();
    setProject(null);
  }
  return (
    <ProjectContext.Provider value={openProject}>
      {children}
      <dialog ref={dialog} aria-label={project?.title || "Project preview"} aria-describedby={project ? "project-description" : undefined} data-has-preview={Boolean(project?.preview)} data-expanded={Boolean(project)} onCancel={(event) => { event.preventDefault(); closeProject(); }} onClose={() => { if (!dialog.current?.open) setProject(null); }} onPointerDown={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        backdropPress.current = event.target === event.currentTarget && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom);
      }} onClick={(event) => {
        if (backdropPress.current && event.target === event.currentTarget) closeProject();
        backdropPress.current = false;
      }} className="sol-project-dialog fixed inset-0 m-auto h-[calc(100dvh_-_var(--ds-space-xl))] max-h-[calc(100dvh_-_var(--ds-space-xl))] w-[calc(100%_-_var(--ds-space-xl))] max-w-none overflow-y-auto overscroll-contain rounded-lg border border-border bg-background p-0 text-foreground backdrop:bg-background/80 backdrop:backdrop-blur-md" data-oid="cf775bf87b">
        {project && <>
          <CrtOverlay layer="preview" />
          <div data-expanded="true" className="sticky top-0 z-20 flex items-center justify-between gap-ds-md border-b border-border bg-background p-ds-lg md:px-ds-2xl 2xl:px-ds-3xl" data-oid="c44a2aff99">
            <p className="type-label uppercase text-muted-foreground" data-oid="248a52d0ad"><span className="text-primary" data-oid="9d524e7c47">SOL</span> / Project notes</p>
            <button autoFocus type="button" onClick={closeProject} className="ds-button ds-button-secondary size-12 shrink-0 border-border bg-transparent p-ds-sm text-foreground hover:bg-muted hover:text-foreground" aria-label="Close project" data-oid="f4f146c63d"><X className="size-5" data-oid="4b0f6e18f7" /></button>
          </div>
          {project.appearance === "graphic" ? <GraphicProjectDetailView title={project.title} notes={project.notes} preview={project.preview} /> : <VideoProjectDetailView title={project.title} notes={project.notes} preview={project.preview} />}
        </>}
      </dialog>
    </ProjectContext.Provider>
  );
}
