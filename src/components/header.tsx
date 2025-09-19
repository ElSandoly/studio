"use client";

import Link from "next/link";
import { PackageSearch, Wrench, Menu, ShoppingCart, Settings, Upload } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "./ui/sheet";
import { usePathname } from 'next/navigation'
import { cn } from "@/lib/utils";


const navLinks = [
  { href: "/parts", label: "قائمة القطع", icon: Wrench },
  { href: "/sales", label: "المبيعات", icon: ShoppingCart },
  { href: "/upload", label: "رفع ملف", icon: Upload },
  { href: "/settings", label: "الإعدادات", icon: Settings },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center gap-2 font-bold text-shadow mr-4">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg">
            <PackageSearch className="h-6 w-6" />
          </div>
          <span className="text-lg hidden sm:inline-block font-headline">شركة الحاج احمد الصندولى</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex flex-1 items-center gap-2 text-sm font-medium mx-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-3 py-2 rounded-md transition-colors hover:bg-accent hover:text-accent-foreground",
                pathname === link.href ? "bg-accent text-accent-foreground" : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">فتح القائمة</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
             <Link href="/" className="flex items-center gap-2 font-bold text-shadow mb-8">
                <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                  <PackageSearch className="h-6 w-6" />
                </div>
                <span className="text-lg font-headline">شركة الحاج احمد الصندولى</span>
              </Link>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-3 text-lg font-medium transition-all hover:bg-accent hover:text-primary",
                        pathname === link.href ? "bg-accent text-primary" : "text-muted-foreground"
                      )}
                    >
                      <link.icon className="h-5 w-5" />
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
