/**
 * Общие классы кнопок. Собраны в одном месте, чтобы hover/press-отклик
 * и длительности перехода были одинаковыми по всему сайту.
 */
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out-soft active:scale-[0.98]";

const btnMd = "px-5 py-3";
const btnSm = "px-4 py-2";

export const btnPrimary = `${btnBase} ${btnMd} bg-accent text-accent-ink hover:bg-accent-hover`;
export const btnPrimarySm = `${btnBase} ${btnSm} bg-accent text-accent-ink hover:bg-accent-hover`;
export const btnGhost = `${btnBase} ${btnMd} border border-line bg-surface/60 text-ink hover:border-line-strong hover:bg-surface`;
