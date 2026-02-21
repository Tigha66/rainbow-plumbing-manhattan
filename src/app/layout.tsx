import type { Metadata } from "next";
export const metadata: Metadata = { title: "Rainbow Plumbing | Manhattan NY", description: "Call (212) 921-7272" };
export default function Layout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
