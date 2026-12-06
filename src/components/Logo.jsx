// Logo MARIO-DEV (piste « monogramme »)
// L'icône est la même forme que public/favicon.svg.
// Les couleurs viennent du thème DaisyUI (accent et accent-content),
// donc le logo suit automatiquement le thème Dracula.

export function LogoIcon({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="14" className="fill-accent" />
      <path d="M14 48V16h8.5L32 30l9.5-14H50v32h-8V29.5L32 43 22 29.5V48z" className="fill-accent-content" />
      <rect x="51" y="50" width="6" height="6" rx="1.5" className="fill-accent-content" />
    </svg>
  );
}

// showText={false} affiche seulement l'icône (utile sur très petit écran)
export default function Logo({ size = 36, showText = true }) {
  return (
    <span className="flex items-center gap-2.5" aria-label="MARIO DEV">
      <LogoIcon size={size} />
      {showText && (
        <span className="font-extrabold text-xl tracking-wide leading-none">
          MARIO<span className="text-accent font-medium">DEV</span>
        </span>
      )}
    </span>
  );
}
