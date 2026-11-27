type Watch = { intersecting: boolean; active: boolean; notify: (active: boolean) => void };

const watches = new Map<Element, Watch>();
let intersection: IntersectionObserver | undefined;
let dialogs: MutationObserver | undefined;

function refresh() {
  const modal = document.querySelector("dialog[open]");
  watches.forEach((watch, element) => {
    const active = watch.intersecting && !document.hidden && (!modal || modal.contains(element));
    if (active !== watch.active) {
      watch.active = active;
      watch.notify(active);
    }
  });
}

/** One observer for all media. Intersection includes horizontal carousel
 * clipping, tab visibility, and the native dialog's top layer. */
export function observeMediaVisibility(element: Element, notify: (active: boolean) => void) {
  if (!dialogs) {
    intersection = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const watch = watches.get(entry.target);
        if (watch) watch.intersecting = entry.isIntersecting && entry.intersectionRatio > 0;
      });
      refresh();
    }, { threshold: [0, 0.05] });
    dialogs = new MutationObserver(refresh);
    dialogs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"], childList: true });
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
  }
  watches.set(element, { intersecting: !intersection, active: false, notify });
  notify(false);
  intersection?.observe(element);
  if (!intersection) refresh();
  return () => {
    intersection?.unobserve(element);
    watches.delete(element);
    if (!watches.size) {
      intersection?.disconnect();
      intersection = undefined;
      dialogs?.disconnect();
      dialogs = undefined;
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    }
  };
}
