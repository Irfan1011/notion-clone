"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { Metadata } from "next";

import Back from "@components/back";

export const metadata: Metadata = {
  title: "500 - Error",
  description: "Something Went Wrong",
};

export default function Error({ error }: { error: unknown }) {
  useEffect(() => {
    console.log(error);
  }, []);

  return (
    <section className="h-full place-content-center place-items-center">
      <Image
        src="/500-light.png"
        alt="500 Server Error"
        width={200}
        height={200}
        className="dark:hidden"
      />
      <Image
        src="/500-dark.png"
        alt="500 Server Error"
        width={200}
        height={200}
        className="hidden dark:block"
      />

      <article className="text-center mx-8">
        <h1 className="font-bold capitalize tracking-wide">
          500 | Server Error
        </h1>
        <p className="font-light mb-2 leading-5 tracking-tight">
          Something went wrong
        </p>

        <Back />
      </article>
    </section>
  );
}
