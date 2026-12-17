"use client";
import { usePathname } from "next/navigation";

// Renders children everywhere except on the course pages (/course/*),
// which have their own header and footer.
export default function HideOnCourse({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/course" || pathname?.startsWith("/course/")) return null;
  return <>{children}</>;
}
