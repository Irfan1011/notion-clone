"use client";

import { useMutation, useQuery } from "convex/react";
import { ChevronDown, PlusCircle, Search } from "lucide-react";

import { api } from "@/convex/_generated/api";
import { toast } from "@ui/toast";
import SidebarItem from "./SidebarItem";

const SidebarItems = () => {
  const getDocuments = useQuery(api.documents.get);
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
        {getDocuments &&
          getDocuments.map((d) => (
            <SidebarItem
              key={d._id}
              icon={ChevronDown}
              onHandleAction={() => {}}
            >
              {d.title}
            </SidebarItem>
          ))}
      </div>
    </>
  );
};

export default SidebarItems;
