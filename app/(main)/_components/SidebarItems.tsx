"use client";

import { useMutation } from "convex/react";
import { PlusCircle, Search } from "lucide-react";

import { api } from "@/convex/_generated/api";
import { toast } from "@ui/toast";
import SidebarItem from "./SidebarItem";
import DocumentList from "./DocumentList";

const SidebarItems = () => {
  const createDocument = useMutation(api.documents.create);

  const handleAddDocument = () => {
    const promise = createDocument({ title: "Untitled" });

    toast.promise(promise, {
      loading: "Creating document...",
      success: "New Document Created",
      error: "Error while creating document",
    });
  };

  return (
    <>
      <SidebarItem icon={Search} onHandleAction={() => {}}>
        Search
      </SidebarItem>
      <SidebarItem icon={PlusCircle} onHandleAction={handleAddDocument}>
        Add Document
      </SidebarItem>

      <div className="mt-4">
        <DocumentList />
      </div>
    </>
  );
};

export default SidebarItems;
