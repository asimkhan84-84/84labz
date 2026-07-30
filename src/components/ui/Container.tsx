import { type ComponentPropsWithoutRef, type ElementType, type ReactNode } from 'react';

type ContainerProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children' | 'className'>;

export default function Container<T extends ElementType = 'div'>({
  as,
  children,
  className = '',
  ...props
}: ContainerProps<T>) {
  const Component = as || 'div';

  return (
    <Component
      className={`mx-auto w-full max-w-site px-5 sm:px-8 lg:px-10 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
