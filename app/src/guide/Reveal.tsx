import type { ReactNode } from "react";
import { useInView } from "../lib/useInView";

/** Sección que se revela con una transición al entrar en pantalla. */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLElement>(0.12);
  return (
    <section ref={ref} className={`${className} reveal${inView ? " in" : ""}`}>
      {children}
    </section>
  );
}
