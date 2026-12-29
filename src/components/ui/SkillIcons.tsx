import type { ReactNode } from "react";
import type { SkillIconName } from "../../content/portfolio";

interface SkillIconProps {
  name: SkillIconName;
}

const skillIconMap: Record<SkillIconName, ReactNode> = {
  java: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M6.5 9.5h9v5.2a4.5 4.5 0 0 1-4.5 4.5 4.5 4.5 0 0 1-4.5-4.5V9.5Z"
        fill="#f89820"
      />
      <path
        d="M15.5 10.2h1.3a2.1 2.1 0 0 1 0 4.2h-1.3"
        fill="none"
        stroke="#f89820"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M9 6.2c0-1 1.4-1.5 1.4-2.7M12.4 6.2c0-1 1.4-1.5 1.4-2.7M6.8 21h8.4"
        fill="none"
        stroke="#5382a1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  go: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="5" fill="#00add8" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontSize="10"
        fontWeight="700"
        fill="#ffffff"
      >
        GO
      </text>
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 2.5c-3.3 0-5.1 1-5.1 2.8v1.8h5.3v1.3H4.7C2.8 8.4 1.4 10 1.4 12.2s1.4 3.8 3.3 3.8h1.8v-2.4c0-1.8 1.2-2.9 3.1-2.9h4.1c1.7 0 2.9-1.2 2.9-2.9V5.3c0-1.8-2.1-2.8-4.6-2.8Zm-2.5 2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
        fill="#3776ab"
      />
      <path
        d="M12 21.5c3.3 0 5.1-1 5.1-2.8v-1.8h-5.3v-1.3h7.5c1.9 0 3.3-1.6 3.3-3.8s-1.4-3.8-3.3-3.8h-1.8v2.4c0 1.8-1.2 2.9-3.1 2.9H10.3c-1.7 0-2.9 1.2-2.9 2.9v2.5c0 1.8 2.1 2.8 4.6 2.8Zm2.5-2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
        fill="#ffd43b"
      />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="3" fill="#f7df1e" />
      <text
        x="20"
        y="20"
        textAnchor="end"
        fontFamily="Inter, sans-serif"
        fontSize="12"
        fontWeight="800"
        fill="#20221b"
      >
        JS
      </text>
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect width="24" height="24" rx="3" fill="#3178c6" />
      <text
        x="20"
        y="20"
        textAnchor="end"
        fontFamily="Inter, sans-serif"
        fontSize="11"
        fontWeight="800"
        fill="#ffffff"
      >
        TS
      </text>
    </svg>
  ),
  lua: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="10" fill="#000080" />
      <circle cx="15.5" cy="8.5" r="3.2" fill="#ffffff" />
      <circle cx="8.2" cy="15.8" r="2" fill="#ffffff" />
    </svg>
  ),
};

const SkillIcon = ({ name }: SkillIconProps) => skillIconMap[name];

export default SkillIcon;
