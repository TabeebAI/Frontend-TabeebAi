import PublicFooter from "@/app/(public)/components/PublicFooter.client";
import PublicNavbar from "@/app/(public)/components/PublicNavbar.client";
import type { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicNavbar />

      <main id="main" className="flex-1">
        {children}
      </main>

      <PublicFooter />
    </div>
  );
}
