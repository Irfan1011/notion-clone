"use client";

import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { useConvexAuth } from "convex/react";

import { Spinner } from "@ui/spinner";
import Sidebar from "./_components/Sidebar";

const MainLayout = ({ children }: { children: ReactNode }) => {
  const { isLoading, isAuthenticated } = useConvexAuth();

  if (isLoading)
    return (
      <div className="w-full h-full place-items-center place-content-center">
        <Spinner />
        <p className="animate-blink">Loading...</p>
      </div>
    );

  if (!isAuthenticated) redirect("/");

  return (
    <main className="w-full h-full flex gap-4">
      <Sidebar />
      {children}
    </main>
  );
};

export default MainLayout;
