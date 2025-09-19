import Link from "next/link";
import { Car, Wrench } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";

const navLinks = [
  { href: "/parts", label: "قائمة القطع" },
  { href: "/upload", label: "رفع ملف CSV" },
  { href: "/settings", label: "الإعدادات" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-shadow">
          <Wrench className="h-6 w-6 text-primary" />
          <span className="text-lg">مخزون سيارتي</span>
        </Link>
        <nav className="flex flex-1 items-center gap-4 text-sm font-medium mx-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
