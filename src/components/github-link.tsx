export function GitHubLink({ className = '', label = 'GitHub' }: { className?: string; label?: string }) {
  return <a href="https://github.com/omkhalane/healthcare-plus" target="_blank" rel="noopener noreferrer" aria-label="HealthCare+ repository on GitHub (opens in a new tab)" className={'inline-flex items-center gap-2 ' + className}>
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5 shrink-0"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1 1.72 1.04 3.27.78.1-.73.39-1.23.71-1.51-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.76 10.76 0 0 1 5.64 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.26c0 .3.21.65.77.54A11.25 11.25 0 0 0 12 .75Z" /></svg>
    <span>{label}</span>
  </a>;
}
