"use client";

import { PlusCircle } from "lucide-react";
import { useMutation } from "convex/react";

import { api } from "@/convex/_generated/api";
import { Button } from "@ui/button";
import { toast } from "@ui/toast";

const CreateDocument = () => {
  const create = useMutation(api.documents.create);

  const handleCreateDocument = () => {
    const promise = create({ title: "Untitled" });

    toast.promise(promise, {
      loading: "Creating document...",
      success: "New Document Created",
      error: "Error while creating document",
    });
  };

  return (
    <Button
      variant="outline"
      className="capitalize cursor-pointer"
      onClick={handleCreateDocument}
    >
      <PlusCircle /> Create New Document
    </Button>
  );
};

export default CreateDocument;
