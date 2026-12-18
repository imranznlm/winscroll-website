import { useId } from "react";

const TONES = {
  blue: { a: "#7aa4ff", b: "#3f63f0", c: "#5245e0" },
};

export default function BrandMark({
  size = 28,
  tone = "blue",
  className = "",
  title,
}) {
  const rawId = useId().replaceAll(":", "");
  const gradientId = `bm-g-${rawId}`;
  const glossId = `bm-s-${rawId}`;
  const colors = TONES[tone] ?? TONES.blue;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : "true"}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="8"
          y1="3"
          x2="41"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={colors.a} />
          <stop offset="0.46" stopColor={colors.b} />
          <stop offset="1" stopColor={colors.c} />
        </linearGradient>
        <radialGradient
          id={glossId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(13.5 8.5) rotate(48) scale(27 18)"
        >
          <stop stopColor="#fff" stopOpacity="0.52" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="1" y="1" width="46" height="46" rx="14" fill={`url(#${gradientId})`} />
      <rect x="1" y="1" width="46" height="46" rx="14" fill={`url(#${glossId})`} />
      <rect
        x="1.75"
        y="1.75"
        width="44.5"
        height="44.5"
        rx="13.25"
        stroke="#fff"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      <path
        d="M12.6 16.8 24 28.6 35.4 16.8"
        stroke="#fff"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="17" y="33" width="14" height="4.2" rx="2.1" fill="#fff" fillOpacity="0.95" />
      <rect x="20.4" y="39.2" width="7.2" height="3.2" rx="1.6" fill="#fff" fillOpacity="0.62" />
    </svg>
  );
}
