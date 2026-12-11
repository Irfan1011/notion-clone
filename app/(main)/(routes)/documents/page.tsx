import Image from "next/image";

import CreateDocument from "./_components/create-document";

export const instant = false;

const Documents = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <div className="w-50 h-50 relative">
        <Image
          src="/empty-dark.png"
          alt="Writing Documents"
          fill
          sizes="(min-width: 40rem) 70%, 50%"
          className="object-contain dark:hidden"
        />
        <Image
          src="/empty-light.png"
          alt="Writing Documents"
          fill
          sizes="(min-width: 40rem) 70%, 50%"
          className="object-cover hidden dark:block"
        />
      </div>
      <CreateDocument />
    </div>
  );
};

export default Documents;
