import { config } from "../config";

export function Monogram() {
  return (
    <div className="monogram" aria-hidden="true">
      <svg className="monogram-svg" viewBox="0 0 75 118" width="75" height="118">
        <path
          d="M37.5 8.5c-2.4 3.2-6.2 4.4-6.2 4.4s3.8 1.2 6.2 4.4c2.4-3.2 6.2-4.4 6.2-4.4s-3.8-1.2-6.2-4.4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <ellipse cx="37.5" cy="59" rx="28.5" ry="40.5" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <ellipse cx="37.5" cy="59" rx="25.2" ry="37.2" fill="none" stroke="currentColor" strokeWidth="0.6" />
        <path
          d="M37.5 109.5c-2.4-3.2-6.2-4.4-6.2-4.4s3.8-1.2 6.2-4.4c2.4 3.2 6.2 4.4 6.2 4.4s-3.8 1.2-6.2 4.4Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>
      <span className="monogram-letters">
        <span>{config.initials[0]}</span>
        <span>{config.initials[1]}</span>
      </span>
    </div>
  );
}
