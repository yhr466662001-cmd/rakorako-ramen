export function DoodleStar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 8C67 34 86 52 112 60C86 68 67 86 60 112C53 86 34 68 8 60C34 52 53 34 60 8Z"
        stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
    </svg>
  );
}

export function DoodleArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 90" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 45C55 10 120 10 175 40" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
      <path d="M160 18L200 40L170 70" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
