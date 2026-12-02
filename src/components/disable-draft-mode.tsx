"use client";

import { useIsPresentationTool } from "next-sanity/hooks";

export function DisableDraftMode() {
  const isPresentationTool = useIsPresentationTool();

  // Inside the Presentation tool the Studio controls Draft Mode
  if (isPresentationTool) return null;

  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed right-4 bottom-4 rounded-md bg-foreground px-4 py-2 text-sm text-background shadow-lg"
    >
      Disable Draft Mode
    </a>
  );
}