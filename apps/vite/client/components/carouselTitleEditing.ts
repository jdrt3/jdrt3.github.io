import type { KeyboardEvent, MouseEvent } from "react";

// Only used by carousel project-title buttons. Leave native button behavior
// intact unless the visual editor has made the title content-editable.
export const carouselTitleEditingProps = {
  onKeyDownCapture(event: KeyboardEvent<HTMLButtonElement>) {
    if (!event.currentTarget.isContentEditable || event.key !== " " || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.ownerDocument.execCommand("insertText", false, " ");
  },
  onKeyUpCapture(event: KeyboardEvent<HTMLButtonElement>) {
    if (!event.currentTarget.isContentEditable || event.key !== " ") return;
    event.preventDefault();
    event.stopPropagation();
  },
  onClickCapture(event: MouseEvent<HTMLButtonElement>) {
    if (!event.currentTarget.isContentEditable) return;
    event.preventDefault();
    event.stopPropagation();
  },
};
