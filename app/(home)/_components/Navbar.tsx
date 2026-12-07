"use client";

import { useTheme } from "next-themes";
import { useConvexAuth } from "convex/react";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Moon, Settings, Sun } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@components/ui/dropdown-menu";
import { Button } from "@components/ui/button";
import { Spinner } from "@components/ui/spinner";
import Logo from "@components/Logo";

const Navbar = () => {
  const { setTheme } = useTheme();
  const { isLoading, isAuthenticated } = useConvexAuth();

  return (
    <header className="w-full fixed top-0">
      <nav className="flex justify-between items-center m-4 md:mx-12">
        <Logo />
        <section className="flex items-center gap-2 md:gap-4">
          {/*AUTHENTICATION*/}
          {isLoading && (
            <AuthLoading>
              <Spinner />
            </AuthLoading>
          )}
          {isAuthenticated && !isLoading && (
            <Authenticated>
              <UserButton />
            </Authenticated>
          )}
          {!isAuthenticated && !isLoading && (
            <Unauthenticated>
              <SignInButton mode="modal">
                <Button className="cursor-pointer">Sign In</Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button className="cursor-pointer">Sign Up</Button>
              </SignUpButton>
            </Unauthenticated>
          )}

          {/*THEMES*/}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="cursor-pointer"
                >
                  <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
                  <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
                  <span className="sr-only">Toggle theme</span>
                </Button>
              }
            />

            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => setTheme("light")}
                className="cursor-pointer"
              >
                <Sun /> Light
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setTheme("dark")}
                className="cursor-pointer"
              >
                <Moon /> Dark
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setTheme("system")}
                className="cursor-pointer"
              >
                <Settings /> System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </section>
      </nav>
    </header>
  );
};

export default Navbar;
