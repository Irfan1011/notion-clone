"use client";

import { redirect } from "next/navigation";
import { ReactNode, useState } from "react";
import { useConvexAuth } from "convex/react";
import { Provider } from "react-redux";

import { makeStore, AppStore } from "@/lib/store";
import { Spinner } from "@ui/spinner";
import Sidebar from "./_components/Sidebar";
import SearchCommand from "@components/SearchCommand";

const MainLayout = ({ children }: { children: ReactNode }) => {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const [store] = useState<AppStore>(makeStore);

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
      <Provider store={store}>
        <Sidebar />
        <SearchCommand />
        {children}
      </Provider>
    </main>
  );
};

export default MainLayout;
