"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useConvexAuth } from "convex/react";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

import { Button } from "@ui/button";
import { Spinner } from "@ui/spinner";

const HEADINGLABELSDATA = [
  { label: "Think", background: "bg-blue-100", dot: "bg-blue-300" },
  { label: "Ship", background: "bg-green-100", dot: "bg-green-300" },
  { label: "Create", background: "bg-lime-100", dot: "bg-lime-300" },
  { label: "Build", background: "bg-yellow-100", dot: "bg-yellow-300" },
  { label: "Jam", background: "bg-blue-100", dot: "bg-blue-300" },
  { label: "Scale", background: "bg-stone-100", dot: "bg-stone-300" },
];

const heading = () => {
  const { isLoading, isAuthenticated } = useConvexAuth();
  const [heading, setHeading] = useState(HEADINGLABELSDATA[0]);

  useEffect(() => {
    const labels = HEADINGLABELSDATA.map((label, index) =>
      setInterval(
        () => {
          setHeading(label);
        },
        2000 * (index + 1),
      ),
    );

    return () => {
      labels.forEach((label) => clearInterval(label));
    };
  }, []);

  return (
    <article className="max-w-2xl flex flex-col gap-4 place-items-center">
      <h1 className="text-xl md:text-3xl font-bold leading-12">
        Welcome to Notion Clone. Where teams and agents{" "}
        <span
          className={`w-fit px-2 md:px-6 inline-flex justify-between items-center gap-2 rounded-full text-xl md:text-3xl text-black ${heading.background}`}
        >
          <span
            className={`w-2 h-2 md:w-4 md:h-4 rounded-full ${heading.dot}`}
          ></span>
          {heading.label}
        </span>{" "}
        together.
      </h1>
      <h3 className="font-light leading-6">
        Capture context, find answers, and automate task with AI built for your
        team.
      </h3>
      {isLoading && <Spinner />}
      {isAuthenticated && !isLoading && (
        <Button size="lg">
          <Link href="/documents" className="flex items-center gap-2">
            Enter Notion Clone <ArrowRight />
          </Link>
        </Button>
      )}
      {!isAuthenticated && !isLoading && (
        <SignInButton mode="modal">
          <Button size="lg" className="flex items-center gap-2 cursor-pointer">
            Try Notion Clone Free <ArrowRight />
          </Button>
        </SignInButton>
      )}
    </article>
  );
};

export default heading;
