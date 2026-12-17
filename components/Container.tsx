import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-site mx-auto w-full px-6 ${className}`}>
      {children}
    </div>
  );
}
