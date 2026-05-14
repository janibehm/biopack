type CompassLogoProps = {
  className?: string
}

export default function CompassLogo({className}: CompassLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 150 150"
      className={className}
      aria-hidden="true"
    >
      <circle cx="75" cy="75" r="35" stroke="currentColor" strokeWidth="3" fill="none" />
      <line x1="25" y1="75" x2="125" y2="75" stroke="currentColor" strokeWidth="3" />
      <line x1="75" y1="25" x2="75" y2="125" stroke="currentColor" strokeWidth="3" />
      <path
        d="M75 30 L83 67 L120 75 L83 83 L75 120 L67 83 L30 75 L67 67 Z"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
        fill="none"
      />
      <polygon points="75,30 83,67 75,75" fill="currentColor" />
      <polygon points="120,75 83,83 75,75" fill="currentColor" />
      <polygon points="75,120 67,83 75,75" fill="currentColor" />
      <polygon points="30,75 67,67 75,75" fill="currentColor" />
    </svg>
  )
}
