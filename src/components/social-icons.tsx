import type { SVGProps } from "react";

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M15 3h-2.2A3.8 3.8 0 0 0 9 6.8V9H7v3h2v9h3v-9h2.4l.6-3H12V6.9c0-.5.3-.9.9-.9H15V3z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M14 3v11.2a3.2 3.2 0 1 1-3.2-3.2c.4 0 .8.1 1.2.2" />
      <path d="M14 3c.4 2.4 2.2 4.2 4.6 4.4v2.6A7.4 7.4 0 0 1 14 8.2" />
    </svg>
  );
}

export const socialIcons = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
};

/* Brand marks in their own colours, drawn on a tile so all three read at one optical size. */
export function BrandMark({ id }: { id: string }) {
  if (id === "facebook") {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#1877F2] shadow-[0_1px_2px_rgba(3,38,78,0.18)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path fill="#fff" d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2H8v2.8h2.5V21h3z" />
        </svg>
      </span>
    );
  }
  if (id === "instagram") {
    return (
      <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[linear-gradient(45deg,#F9CE34_0%,#EE2A7B_52%,#6228D7_100%)] shadow-[0_1px_2px_rgba(3,38,78,0.18)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="#fff" strokeWidth="1.9" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <circle cx="12" cy="12" r="3.6" />
          <circle cx="16.9" cy="7.1" r="1" fill="#fff" stroke="none" />
        </svg>
      </span>
    );
  }
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-[#111114] shadow-[0_1px_2px_rgba(3,38,78,0.18)]">
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
        <path fill="#25F4EE" d="M14.2 3h2.1c.2 1.6 1 2.7 2.6 3v2.2c-1.1 0-2.1-.3-3-.9v5.9a5.1 5.1 0 1 1-5.1-5.1c.3 0 .5 0 .8.1v2.3a2.8 2.8 0 1 0 2 2.7V3z" />
        <path fill="#FE2C55" d="M15.4 3h1.2c.2 1.6 1 2.7 2.6 3v2.2c-1.1 0-2.1-.3-3-.9v5.9a5.1 5.1 0 1 1-5.1-5.1c.3 0 .5 0 .8.1v2.3a2.8 2.8 0 1 0 2 2.7V3z" opacity="0.85" />
        <path fill="#fff" d="M13.4 3h1.6c.2 1.6 1 2.7 2.6 3v2.2c-1.1 0-2.1-.3-3-.9v5.9a5.1 5.1 0 1 1-5.1-5.1c.3 0 .5 0 .8.1v2.3a2.8 2.8 0 1 0 2 2.7V3z" />
      </svg>
    </span>
  );
}
