import { useEffect } from "react";
import { profile } from "@/data/profile";

const defaultTitle = profile.displayName;

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${profile.displayName}` : defaultTitle;
    return () => {
      document.title = defaultTitle;
    };
  }, [title]);
}
