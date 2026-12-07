import Image from "next/image";
import type { Metadata } from "next";

import Back from "@components/back";

export const metadata: Metadata = {
  title: "404 - Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <section className="h-full place-content-center place-items-center">
      <Image
        src="/notFound-light.png"
        alt="Not Found"
        width={200}
        height={200}
        className="dark:hidden"
      />
      <Image
        src="/notFound-dark.png"
        alt="Not Found"
        width={200}
        height={200}
        className="hidden dark:block"
      />

      <article className="text-center mx-8">
        <h1 className="font-bold capitalize tracking-wide">Page Not Found</h1>
        <p className="font-light mb-2 leading-5 tracking-tight">
          Either this page doesn't exist, or you don't have access to this page.
        </p>

        <Back />
      </article>
    </section>
  );
}
