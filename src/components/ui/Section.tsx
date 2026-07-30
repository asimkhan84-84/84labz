import { type HTMLAttributes } from 'react';
import Container from './Container';

export default function Section({
  className = '',
  children,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section className={`py-24 sm:py-28 lg:py-[120px] ${className}`} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
