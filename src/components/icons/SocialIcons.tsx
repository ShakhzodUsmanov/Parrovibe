import type { SVGProps } from "react";

/**
 * Минималистичная векторная иконка Telegram.
 */
export function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M21.2 4.4L2.9 11.5C1.9 11.9 1.9 12.6 2.7 12.9L7.4 14.4L18.2 7.6C18.7 7.3 19.2 7.5 18.8 7.9L10 15.8L9.7 20.6C10.1 20.6 10.3 20.4 10.6 20.1L12.9 17.9L17.7 21.4C18.6 21.9 19.2 21.6 19.4 20.6L22.5 5.8C22.8 4.6 22 4 21.2 4.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Минималистичная контурная иконка Instagram.
 */
export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}
