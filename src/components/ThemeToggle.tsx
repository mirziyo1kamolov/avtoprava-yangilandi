import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch { /* ignore */ }
  }
  return (
    <button onClick={toggle} aria-label="Rejimni almashtirish" className="rounded-lg border bg-card p-2 hover:bg-muted">
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
