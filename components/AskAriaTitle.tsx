/**
 * "Ask ARIA — Your Automated Real Estate Intelligent Assistant"
 * with the ARIA acronym letters emphasised.
 */
export function AskAriaTitle({ className = "" }: { className?: string }) {
  const b = "font-semibold text-accent";
  return (
    <h2 className={`font-heading leading-snug ${className}`}>
      Ask <span className={b}>ARIA</span> — Your <span className={b}>A</span>
      utomated <span className={b}>R</span>eal Estate <span className={b}>I</span>
      ntelligent <span className={b}>A</span>ssistant
    </h2>
  );
}
