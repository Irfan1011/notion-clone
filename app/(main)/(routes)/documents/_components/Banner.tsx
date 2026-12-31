"use client";

import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";

import type { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import { toast } from "@ui/toast";
import { Button } from "@ui/button";
import ModalDialog from "@components/ModalDialog";

type BannerProps = {
  documentId: Id<"documents">;
};

const Banner = ({ documentId }: BannerProps) => {
  const router = useRouter();
  const restore = useMutation(api.documents.restore);
  const remove = useMutation(api.documents.remove);

  const handleRestore = () => {
    const promise = restore({ id: documentId });

    toast.promise(promise, {
      loading: "Restoring document...",
      success: "Document Restored",
      error: "Error while restoring document",
    });
  };

  const handleRemove = () => {
    const promise = remove({ id: documentId });

    toast.promise(promise, {
      loading: "Removing document...",
      success: "Document removed permanently",
      error: "Error while removing document",
    });

    router.push("/documents");
  };

  return (
    <div className="w-full p-1 px-2 mt-2 bg-rose-500 flex justify-center items-center gap-2">
      <p className="text-sm capitalize">
        This document is Archived inside Trash Box.
      </p>
      <Button
        variant="outline"
        size="sm"
        onClick={handleRestore}
        className="bg-transparent border-white rounded-md cursor-pointer hover:bg-primary/5 hover:text-white"
      >
        Restore
      </Button>
      <ModalDialog onConfirm={handleRemove}>
        <div
          role="button"
          className="p-1 px-2 bg-transparent text-sm font-normal border border-white rounded-md cursor-pointer hover:bg-primary/5 hover:text-white"
        >
          Remove
        </div>
      </ModalDialog>
    </div>
  );
};

export default Banner;
