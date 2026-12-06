"use client";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      onClick={toggle}
      className="cursor-pointer text-dim transition-colors hover:text-fg"
    >
      <span className="light:hidden">light</span>
      <span className="hidden light:inline">dark</span>
    </button>
  );
}
