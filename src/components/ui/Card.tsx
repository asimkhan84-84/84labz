import { type HTMLAttributes } from 'react';

export default function Card({
  className = '',
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-[20px] border border-border bg-surface-elevated p-6 shadow-card transition-[border-color,background-color,box-shadow,transform] duration-500 ease-premium hover:-translate-y-0.5 hover:border-border-strong hover:shadow-medium sm:p-7 lg:p-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
