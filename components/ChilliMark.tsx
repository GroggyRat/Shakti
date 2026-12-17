/**
 * TODO: placeholder chilli. Replace with the chilli traced from the sign
 * (step 1 logo trace needs public/images/storefront.webp and
 * logo-from-sign.png, which are not in the repo yet).
 */
export function ChilliMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 40"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 9.5c5 1 6.2 8.6 3.3 17.4-1.9 5.8-5 9.9-8.3 11.1 1.6-4.6 1.7-10.6 1-17C7.4 14.6 8.4 10.4 12 9.5Z"
        fill="var(--color-chilli)"
      />
      <path
        d="M12 9.8c-.3-3 .9-5.6 3.4-7.6"
        stroke="var(--color-leaf)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M9.2 10.4c.9-1.9 3.6-2.6 6.4-1.4-1.3 1.6-4 2.3-6.4 1.4Z"
        fill="var(--color-leaf)"
      />
    </svg>
  );
}
