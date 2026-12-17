import type { ComponentProps } from "react";

/** Content width 1160px with 24px side padding. */
export function Container({
  children,
  className = "",
  ...rest
}: ComponentProps<"div">) {
  return (
    <div className={`mx-auto w-full max-w-site px-6 ${className}`} {...rest}>
      {children}
    </div>
  );
}
