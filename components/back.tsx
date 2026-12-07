"use client";

import { useRouter } from "next/navigation";

import { Button } from "@components/ui/button";
import { SquareArrowLeft } from "lucide-react";

const Back = () => {
  const router = useRouter();

  return (
    <Button
      variant="outline"
      size="sm"
      className="cursor-pointer"
      onClick={() => router.back()}
    >
      <SquareArrowLeft /> Go back to previous page.
    </Button>
  );
};

export default Back;
