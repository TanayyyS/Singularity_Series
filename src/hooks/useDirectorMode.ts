import { useCallback, useEffect, useState } from "react";

const QUERY_KEY = "director";

function initialOpen(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get(QUERY_KEY) === "1";
}

export function useDirectorMode() {
  const [open, setOpen] = useState<boolean>(initialOpen);

  const toggle = useCallback(() => {
    setOpen((value) => !value);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.ctrlKey &&
        event.shiftKey &&
        (event.key === "D" || event.key === "d")
      ) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return { open, setOpen, toggle };
}
