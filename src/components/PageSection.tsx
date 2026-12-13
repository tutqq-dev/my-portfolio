import type { ReactNode } from "react";

export interface PageSectionProps {
  className: string;
  id?: string;
  children: ReactNode;
}

/** Full-width container for a page. The App_Shell renders the single particle layer. */
export function PageSection({ className, id, children }: PageSectionProps) {
  return (
    <section className={className} id={id}>
      {children}
    </section>
  );
}
