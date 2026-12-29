"use client";

import { useEffect } from "react";
import { MoonIcon, SunIcon } from "./icons";

const KEY = "theme";
const DARK = "(prefers-color-scheme: dark)";

/**
 * Runs in <head> before the page paints, so dark mode never flashes white.
 * A saved choice wins; otherwise it follows the device.
 */
export const themeScript = `try{var t=localStorage.getItem("${KEY}");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("${DARK}").matches)}catch(e){}`;

/** Switches between light and dark, and remembers the choice. */
export function ThemeToggle() {
  // Until someone chooses, keep following the device as it changes.
  useEffect(() => {
    const media = window.matchMedia(DARK);
    const follow = () => {
      if (localStorage.getItem(KEY)) return;
      document.documentElement.classList.toggle("dark", media.matches);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(KEY, dark ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="-m-2 grid size-9 place-items-center rounded-full text-muted transition-colors hover:text-ink"
    >
      {/* Both icons render; CSS shows the right one, so there is no flash. */}
      <MoonIcon className="size-[1.125rem] dark:hidden" />
      <SunIcon className="hidden size-[1.125rem] dark:block" />
    </button>
  );
}
