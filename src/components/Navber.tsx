"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, LayoutGrid, LogOut, Menu, Settings } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
];

// Every role has its own dashboard page.
function getDashboardLink(role?: string) {
  if (role === "vendor") {
    return "/dashboard/vendor";
  }

  if (role === "admin") {
    return "/dashboard/admin";
  }

  return "/dashboard/customer";
}

// "John Doe" -> "JD"
function getInitials(name?: string) {
  if (!name) {
    return "U";
  }

  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const Navber = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const role = user?.role ?? "customer";
  const dashboardLink = getDashboardLink(role);
  const initials = getInitials(user?.name);

  async function handleLogout() {
    await authClient.signOut();
    router.push("/sign-in");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/wedplan.png"
            alt="WedPlan"
            width={160}
            height={44}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop auth */}
        <div className="hidden items-center gap-2 md:flex">
          {isPending ? null : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" className="gap-2">
                    <Avatar>
                      {user.image && (
                        <AvatarImage src={user.image} alt={user.name} />
                      )}
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                    <span className="max-w-32 truncate text-sm">
                      {user.name}
                    </span>
                    <ChevronDown className="size-4" />
                  </Button>
                }
              />

              <DropdownMenuContent align="end" className="w-60">
                <div className="space-y-1 p-2">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user.email}
                  </p>
                  <Badge variant="secondary" className="capitalize">
                    {role}
                  </Badge>
                </div>

                <DropdownMenuSeparator />

                <DropdownMenuItem render={<Link href={dashboardLink} />}>
                  <LayoutGrid />
                  Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem render={<Link href="/profile" />}>
                  <Settings />
                  Profile Settings
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                  <LogOut />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/sign-in" className="px-3 text-sm font-medium">
                Sign In
              </Link>
              <Button render={<Link href="/sign-up" />}>Sign Up</Button>
            </>
          )}
        </div>

        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu />
                </Button>
              }
            />

            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>
                  <Image
                    src="/wedplan.png"
                    alt="WedPlan"
                    width={140}
                    height={38}
                    className="h-9 w-auto object-contain"
                  />
                </SheetTitle>
              </SheetHeader>

              <nav className="flex flex-col px-4">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <Link
                        href={link.href}
                        className="py-2 text-sm font-medium"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto space-y-2 border-t p-4">
                {user ? (
                  <>
                    <p className="text-sm font-semibold">{user.name}</p>
                    <Badge variant="secondary" className="capitalize">
                      {role}
                    </Badge>

                    <SheetClose
                      render={
                        <Link href={dashboardLink} className="block text-sm" />
                      }
                    >
                      Dashboard
                    </SheetClose>

                    <SheetClose
                      render={
                        <Link href="/profile" className="block text-sm" />
                      }
                    >
                      Profile Settings
                    </SheetClose>

                    <Button
                      variant="destructive"
                      className="w-full"
                      onClick={handleLogout}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <SheetClose
                      render={
                        <Link
                          href="/sign-in"
                          className="block py-2 text-sm font-medium"
                        />
                      }
                    >
                      Sign In
                    </SheetClose>

                    <Button
                      render={<Link href="/sign-up" />}
                      className="w-full"
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navber;
