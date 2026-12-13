import type { ReactNode } from "react";

export interface ExternalButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/** A primary-style button rendered as an anchor that opens in a new tab. */
export function ExternalButton({
  href,
  children,
  className,
  ariaLabel,
}: ExternalButtonProps) {
  const classes = className
    ? `btn btn-primary ${className}`
    : "btn btn-primary";
  return (
    <a
      className={classes}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
