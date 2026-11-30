"use client";

import { BsGear } from "react-icons/bs";
import { toggleTheme } from "@/lib/utils/theme";

export default function ThemeToggle() {
  return (
    <button type="button" onClick={toggleTheme} className="theme-toggle">
      <BsGear size={16} aria-hidden />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </button>
  );
}
