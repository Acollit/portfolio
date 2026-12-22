"use client";

/** Кнопка в подвале: перезапускает интро с точечной матрицей (слушает DotMatrix). */
export function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("intro:replay"))}
      className="replay-intro group inline-flex items-center gap-2 font-mono text-xs tracking-wide text-dim transition-colors duration-200 hover:text-accent"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="size-3.5 transition-transform duration-500 ease-swift group-hover:-rotate-180"
      >
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v4.5h4.5" />
      </svg>
      Повторить интро
    </button>
  );
}
