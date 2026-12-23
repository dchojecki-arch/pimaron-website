/** One seamless wave period, drawn twice so a -50% slide loops without a seam. */
function Wave({ className, d }: { className: string; d: string }) {
  return (
    <svg className={`portal-wave ${className}`} viewBox="0 0 2400 400" preserveAspectRatio="none" aria-hidden="true">
      <path fill="currentColor" d={d} />
    </svg>
  );
}

const WAVE_A =
  'M0 120 C 200 60 400 60 600 120 S 1000 180 1200 120 S 1600 60 1800 120 S 2200 180 2400 120 V400 H0 Z';
const WAVE_B =
  'M0 100 C 150 150 450 150 600 100 S 1050 50 1200 100 S 1650 150 1800 100 S 2250 50 2400 100 V400 H0 Z';
const WAVE_C =
  'M0 90 C 100 40 500 40 600 90 S 1100 140 1200 90 S 1700 40 1800 90 S 2300 140 2400 90 V400 H0 Z';

/** Living backdrop of the employee portal: drifting light and slow liquid layers in brand colours. */
export default function PortalBackdrop() {
  return (
    <div className="portal-backdrop" aria-hidden="true">
      <div className="portal-orb portal-orb--a" />
      <div className="portal-orb portal-orb--b" />
      <div className="portal-orb portal-orb--c" />
      <div className="portal-waves">
        <Wave className="portal-wave--1" d={WAVE_A} />
        <Wave className="portal-wave--2" d={WAVE_B} />
        <Wave className="portal-wave--3" d={WAVE_C} />
      </div>
    </div>
  );
}
