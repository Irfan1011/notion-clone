import Image from "next/image";
import { PlusCircle } from "lucide-react";

import { Button } from "@ui/button";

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
      <Button variant="outline" className="capitalize cursor-pointer">
        <PlusCircle /> Create New Document
      </Button>
    </div>
  );
};

export default Documents;
