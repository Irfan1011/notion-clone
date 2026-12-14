import Image from "next/image";

const Heroes = () => {
  return (
    <article className="max-w-250 w-full h-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-content-center place-items-center relative">
      <Image
        src="/hero1-light.png"
        alt="Writing Documents"
        fill
        sizes="(min-width: 40rem) 70%, 50%"
        className="col-start-1 col-end-2 object-contain dark:hidden"
      />
      <Image
        src="/hero1-dark.png"
        alt="Writing Documents"
        fill
        sizes="(min-width: 40rem) 70%, 50%"
        className="col-start-1 col-end-2 object-contain hidden dark:block"
      />

      <Image
        src="/hero2-light.png"
        alt="Writing Documents"
        fill
        sizes="(min-width: 40rem) 70%, 50%"
        className="col-start-2 col-end-3 object-contain hidden md:block dark:hidden"
      />
      <Image
        src="/hero2-dark.png"
        alt="Writing Documents"
        fill
        sizes="(min-width: 40rem) 70%, 50%"
        className="col-start-2 col-end-3 object-contain hidden md:dark:block"
      />

      <Image
        src="/hero3-light.png"
        alt="Writing Documents"
        fill
        sizes="(min-width: 40rem) 70%, 50%"
        className="col-start-3 col-end-4 object-contain hidden lg:block dark:hidden"
      />
      <Image
        src="/hero3-dark.png"
        alt="Writing Documents"
        fill
        sizes="(min-width: 40rem) 70%, 50%"
        className="col-start-3 col-end-4 object-contain hidden lg:dark:block"
      />
    </article>
  );
};

export default Heroes;
