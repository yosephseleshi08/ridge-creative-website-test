import React, { useId } from 'react';

export const SOCIAL_URLS = {
  instagram: 'https://www.instagram.com/ridge_creative_/',
  facebook: 'https://web.facebook.com/profile.php?id=61563444573166',
  threads:
    'https://www.threads.com/@ridge_creative_?xmt=AQG0iXZnd_rd8EqXBlqSSd9iWcj13RMStyoA2r0baha6oQc',
} as const;

interface SocialLinksProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function InstagramIcon({ className = 'w-[22px] h-[22px]' }: { className?: string }) {
  const uid = useId();
  const gradA = `${uid}-ig-a`;
  const gradB = `${uid}-ig-b`;

  return (
    <svg
      role="img"
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id={gradA}
          cx="-167.747"
          cy="-6.147"
          r="255.952"
          gradientTransform="matrix(0 -1.982 -1.8439 0 124.667 218.883)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fd5" />
          <stop offset="0.1" stopColor="#fd5" />
          <stop offset="0.5" stopColor="#ff543e" />
          <stop offset="1" stopColor="#c837ab" />
        </radialGradient>
        <radialGradient
          id={gradB}
          cx="278.405"
          cy="166.356"
          r="255.952"
          gradientTransform="matrix(.1739 .8687 3.5818 -.7172 -730.042 -85.605)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#3771c8" />
          <stop offset="0.128" stopColor="#3771c8" />
          <stop offset="1" stopColor="#60f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M256.1.1C149.2.1 118 .2 111.9.7 89.9 2.5 76.3 6 61.4 13.4 50 19.1 40.9 25.6 32 34.9 15.8 51.8 5.9 72.5 2.4 97.2.7 109.2.2 111.6.1 172.8V256c0 106.8.1 138 .6 144.1 1.8 21.3 5.1 34.8 12.2 49.5 13.5 28.1 39.4 49.2 69.9 57.1 10.6 2.7 22.2 4.2 37.2 4.9 6.3.3 71 .5 135.6.5s129.3-.1 135.5-.4c17.3-.8 27.4-2.2 38.5-5 30.7-7.9 56.1-28.7 69.9-57.2 7-14.3 10.5-28.3 12.1-48.5.3-4.4.5-74.7.5-144.9s-.2-140.4-.5-144.8c-1.6-20.6-5.1-34.4-12.3-49-5.9-12-12.4-20.9-21.9-30-16.9-16.2-37.6-26-62.3-29.6C403.1 1 400.8.5 339.6.4h-83.5z"
        fill={`url(#${gradA})`}
      />
      <path
        d="M256.1.1C149.2.1 118 .2 111.9.7 89.9 2.5 76.3 6 61.4 13.4 50 19.1 40.9 25.6 32 34.9 15.8 51.8 5.9 72.5 2.4 97.2.7 109.2.2 111.6.1 172.8V256c0 106.8.1 138 .6 144.1 1.8 21.3 5.1 34.8 12.2 49.5 13.5 28.1 39.4 49.2 69.9 57.1 10.6 2.7 22.2 4.2 37.2 4.9 6.3.3 71 .5 135.6.5s129.3-.1 135.5-.4c17.3-.8 27.4-2.2 38.5-5 30.7-7.9 56.1-28.7 69.9-57.2 7-14.3 10.5-28.3 12.1-48.5.3-4.4.5-74.7.5-144.9s-.2-140.4-.5-144.8c-1.6-20.6-5.1-34.4-12.3-49-5.9-12-12.4-20.9-21.9-30-16.9-16.2-37.6-26-62.3-29.6C403.1 1 400.8.5 339.6.4h-83.5z"
        fill={`url(#${gradB})`}
      />
      <path
        d="M256 67c-51.3 0-57.8.2-77.9 1.1s-33.9 4.1-45.9 8.8c-12.4 4.8-23 11.3-33.5 21.8s-17 21.1-21.8 33.5c-4.7 12-7.9 25.8-8.8 45.9-.9 20.2-1.1 26.6-1.1 77.9s.2 57.8 1.1 77.9 4.1 33.9 8.8 45.9c4.8 12.4 11.3 23 21.8 33.5s21 17 33.5 21.8c12 4.7 25.8 7.9 45.9 8.8 20.2.9 26.6 1.1 77.9 1.1s57.8-.2 77.9-1.1 33.9-4.1 45.9-8.8c12.4-4.8 23-11.3 33.5-21.8s17-21.1 21.8-33.5c4.6-12 7.8-25.8 8.8-45.9.9-20.2 1.1-26.6 1.1-77.9s-.2-57.8-1.1-77.9-4.1-33.9-8.8-45.9c-4.8-12.4-11.3-23-21.8-33.5s-21-17-33.5-21.8c-12-4.7-25.8-7.9-45.9-8.8-20.2-.9-26.6-1.1-77.9-1.1m-17 34.1h17c50.5 0 56.4.2 76.4 1.1 18.4.8 28.4 3.9 35.1 6.5 8.8 3.4 15.1 7.5 21.7 14.1s10.7 12.9 14.1 21.7c2.6 6.7 5.7 16.7 6.5 35.1.9 19.9 1.1 25.9 1.1 76.4s-.2 56.4-1.1 76.4c-.8 18.4-3.9 28.4-6.5 35.1-3.4 8.8-7.5 15.1-14.1 21.7s-12.9 10.7-21.7 14.1c-6.7 2.6-16.7 5.7-35.1 6.5-19.9.9-25.9 1.1-76.4 1.1s-56.5-.2-76.4-1.1c-18.4-.9-28.4-3.9-35.1-6.5-8.8-3.4-15.1-7.5-21.7-14.1s-10.7-12.9-14.1-21.7c-2.6-6.7-5.7-16.7-6.5-35.1-.9-19.9-1.1-25.9-1.1-76.4s.2-56.4 1.1-76.4c.8-18.4 3.9-28.4 6.5-35.1 3.4-8.8 7.5-15.1 14.1-21.7s12.9-10.7 21.7-14.1c6.7-2.6 16.7-5.7 35.1-6.5 17.4-.9 24.2-1.1 59.4-1.1m117.9 31.4c-12.5 0-22.7 10.1-22.7 22.7 0 12.5 10.2 22.7 22.7 22.7s22.7-10.2 22.7-22.7-10.2-22.8-22.7-22.7M256 159c-53.6 0-97.1 43.5-97.1 97.1s43.5 97 97.1 97 97-43.4 97-97-43.4-97.1-97-97.1m0 34c34.8 0 63 28.2 63 63s-28.2 63-63 63-63-28.2-63-63 28.2-63 63-63"
        fill="#fff"
      />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-[22px] h-[22px]' }: { className?: string }) {
  const uid = useId();
  const gradId = `${uid}-fb`;

  return (
    <svg
      role="img"
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="-319.25"
          x2="-319.25"
          y1="261.346"
          y2="248.919"
          gradientTransform="matrix(40 0 0 39.7778 13026.001 -9901.57)"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#0062e0" />
          <stop offset="1" stopColor="#19afff" />
        </linearGradient>
      </defs>
      <path
        d="M213.8 509.4C92.2 487.7 0 382.7 0 256 0 115.2 115.2 0 256 0s256 115.2 256 256c0 126.7-92.2 231.7-213.8 253.4l-14.1-11.5h-56.3z"
        fill={`url(#${gradId})`}
      />
      <path
        d="m355.8 327.7 11.5-71.7h-67.8v-49.9c0-20.5 7.7-35.8 38.4-35.8h33.3V105c-17.9-2.6-38.4-5.1-56.3-5.1-58.9 0-99.8 35.8-99.8 99.8V256h-64v71.7h64v180.5c14.1 2.6 28.2 3.8 42.2 3.8 14.1 0 28.2-1.3 42.2-3.8V327.7z"
        fill="#fff"
      />
    </svg>
  );
}

export function ThreadsIcon({
  className = 'w-[22px] h-[22px]',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'dark' | 'light';
}) {
  return (
    <svg
      role="img"
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="16"
        y="16"
        width="480"
        height="480"
        rx="116"
        fill="#000000"
        stroke={variant === 'dark' ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.08)'}
        strokeWidth="14"
      />
      <g transform="translate(89 72) scale(0.72)">
        <path
          fill="#ffffff"
          d="M378.5 237.3c-2.2-1.1-4.4-2.1-6.7-3-4-72.8-43.7-114.5-110.6-114.9h-.9c-40 0-73.2 17.1-93.7 48.1l36.7 25.2c15.3-23.2 39.3-28.1 56.9-28.1h.6c22 .1 38.6 6.5 49.3 19q11.7 13.65 15.6 37.5c-19.5-3.3-40.6-4.3-63.1-3-63.5 3.7-104.4 40.7-101.6 92.2 1.4 26.1 14.4 48.6 36.6 63.3 18.8 12.4 43 18.5 68.2 17.1 33.2-1.8 59.3-14.5 77.5-37.7 13.8-17.6 22.5-40.4 26.4-69.1 15.8 9.6 27.6 22.1 34 37.2 11 25.7 11.7 67.9-22.8 102.3-30.2 30.2-66.5 43.2-121.3 43.6-60.8-.5-106.8-20-136.7-58-28-35.6-42.5-87-43-152.8.5-65.8 15-117.2 43-152.8 29.9-38 75.9-57.5 136.7-58 61.3.5 108.1 20.1 139.1 58.3 15.2 18.7 26.7 42.3 34.3 69.8l43.1-11.5c-9.2-33.8-23.6-63-43.3-87.1C393.2 25.6 335 .5 259.9 0h-.3C184.8.5 127.2 25.7 88.5 74.9c-34.4 43.8-52.2 104.6-52.8 180.9v.4c.6 76.3 18.3 137.2 52.8 180.9 38.7 49.2 96.2 74.4 171.1 74.9h.3c66.6-.5 113.5-17.9 152.1-56.5 50.6-50.5 49-113.8 32.4-152.7-11.9-27.9-34.7-50.5-65.9-65.5M263.6 345.4c-27.8 1.6-56.8-10.9-58.2-37.7-1.1-19.8 14.1-42 59.9-44.6 5.2-.3 10.4-.5 15.4-.5 16.6 0 32.2 1.6 46.3 4.7-5.2 65.9-36.1 76.6-63.4 78.1"
        />
      </g>
    </svg>
  );
}

const ITEMS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: SOCIAL_URLS.instagram,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: SOCIAL_URLS.facebook,
  },
  {
    id: 'threads',
    label: 'Threads',
    href: SOCIAL_URLS.threads,
  },
] as const;

export function SocialLinks({ variant = 'dark', className = '' }: SocialLinksProps) {
  const itemClasses =
    variant === 'dark'
      ? 'bg-[#111722] border border-[#d5a039]/25 hover:border-[#d5a039]/75 hover:bg-[#1a2233]'
      : 'bg-white border border-stone-200 hover:border-[#d5a039]/65 hover:bg-stone-50 shadow-sm';

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 ${className}`}
      aria-label="Social media links"
    >
      {ITEMS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          aria-label={`Ridge Creative on ${item.label}`}
          title={item.label}
          target="_blank"
          rel="noopener noreferrer"
          className={`min-w-[44px] min-h-[44px] rounded-xl inline-flex items-center justify-center transition-colors ${itemClasses}`}
        >
          {item.id === 'instagram' && <InstagramIcon className="w-[22px] h-[22px]" />}
          {item.id === 'facebook' && <FacebookIcon className="w-[22px] h-[22px]" />}
          {item.id === 'threads' && (
            <ThreadsIcon className="w-[22px] h-[22px]" variant={variant} />
          )}
        </a>
      ))}
    </div>
  );
}
