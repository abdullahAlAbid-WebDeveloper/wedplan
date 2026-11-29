import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
];

const Navber = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EADFD3] bg-[#FFFBF7]/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/wedplan.png"
            alt="WedPlan"
            width={180}
            height={50}
            className="h-11 w-auto object-contain sm:h-12"
            priority
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-[#5C4F49] transition-colors hover:text-[#8B2E3F]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#8B2E3F] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/sign-in"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "h-10 px-4 text-sm text-[#5C4F49] hover:bg-[#F6EDE6] hover:text-[#8B2E3F]"
            )}
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className={cn(
              buttonVariants(),
              "h-10 rounded-full bg-[#8B2E3F] px-6 text-sm text-white shadow-sm hover:bg-[#742535]"
            )}
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open menu"
                  className="text-[#5C4F49] hover:bg-[#F6EDE6] hover:text-[#8B2E3F]"
                >
                  <Menu />
                </Button>
              }
            />
            <SheetContent side="right" className="w-72 bg-[#FFFBF7]">
              <SheetHeader>
                <SheetTitle>
                  <Image
                    src="/wedplan.png"
                    alt="WedPlan"
                    width={150}
                    height={42}
                    className="h-10 w-auto object-contain"
                  />
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className="rounded-md px-3 py-2 text-sm font-medium text-[#5C4F49] hover:bg-[#F6EDE6] hover:text-[#8B2E3F]"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-2 border-t border-[#EADFD3] p-4">
                <SheetClose
                  render={
                    <Link
                      href="/sign-in"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 border-[#EADFD3] text-[#5C4F49] hover:bg-[#F6EDE6]"
                      )}
                    />
                  }
                >
                  Sign In
                </SheetClose>
                <SheetClose
                  render={
                    <Link
                      href="/sign-up"
                      className={cn(
                        buttonVariants(),
                        "h-10 rounded-full bg-[#8B2E3F] text-white hover:bg-[#742535]"
                      )}
                    />
                  }
                >
                  Sign Up
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navber;
