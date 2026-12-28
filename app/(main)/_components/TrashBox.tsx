"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery } from "convex/react";
import { Search, Trash, Undo } from "lucide-react";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "@ui/toast";
import { Input } from "@ui/input";
import ModalDialog from "@components/ModalDialog";

const TrashBox = () => {
  const router = useRouter();
  const params = useParams();
  const [search, setSearch] = useState("");
  const documents = useQuery(api.documents.getTrash);
  const restore = useMutation(api.documents.restore);
  const remove = useMutation(api.documents.remove);

  const filteredDocument = documents?.filter((document) =>
    document.title.toLowerCase().includes(search.toLowerCase()),
  );

  const handleRedirectDocument = (documentId: Id<"documents">) => {
    router.push(`/documents/${documentId}`);
  };

  const handleRestoreDocument = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    documentId: Id<"documents">,
  ) => {
    event.stopPropagation();

    const promise = restore({ id: documentId });

    toast.promise(promise, {
      loading: "Restoring document...",
      success: "Document Restored",
      error: "Error while restoring document",
    });
  };

  const handleRemoveDocument = (documentId: Id<"documents">) => {
    const promise = remove({ id: documentId });

    toast.promise(promise, {
      loading: "Removing document...",
      success: "Document removed permanently",
      error: "Error while removing document",
    });

    if (params.documentId === documentId) router.push("/documents");
  };

  return (
    <div className="text-sm">
      <div className="p-2 flex items-center gap-2">
        <Search className="w-4 h-4" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-secondary focus-visible:ring-transparent"
          placeholder="Search archived document"
        />
      </div>
      <div className="mt-2">
        {(filteredDocument === undefined || filteredDocument.length <= 0) && (
          <p className="p-4 text-center text-muted-foreground">
            No document found.
          </p>
        )}
        {filteredDocument &&
          filteredDocument.map((document) => (
            <div
              key={document._id}
              role="button"
              onClick={() => handleRedirectDocument(document._id)}
              className="flex justify-between items-center text-sm rounded-sm hover:bg-primary/5"
            >
              <span className="truncate cursor-pointer">{document.title}</span>
              <div className="flex items-center">
                <div
                  role="button"
                  onClick={(e) => handleRestoreDocument(e, document._id)}
                  className="p-2 rounded-sm cursor-pointer hover:bg-neutral-300/50 dark:hover:bg-neutral-600/50"
                >
                  <Undo className="w-4 h-4 text-muted-foreground" />
                </div>
                <ModalDialog
                  onConfirm={() => handleRemoveDocument(document._id)}
                >
                  <div
                    role="button"
                    className="p-2 rounded-sm cursor-pointer hover:bg-neutral-300/50 dark:hover:bg-neutral-600/50"
                  >
                    <Trash className="w-4 h-4 text-muted-foreground" />
                  </div>
                </ModalDialog>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default TrashBox;
