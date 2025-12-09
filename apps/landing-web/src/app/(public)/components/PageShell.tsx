import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
  return (
    <main
      className={cn(
        "mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16 md:px-10 lg:px-16",
        className
      )}
    >
      {children}
    </main>
  );
}

