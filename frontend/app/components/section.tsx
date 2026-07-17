import { Container } from "./container";
import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({
  children,
  className = "",
  containerClassName = "",
}: SectionProps) {
  return (
    <section className={`py-12 lg:py-16 ${className}`}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
