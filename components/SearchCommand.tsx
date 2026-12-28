"use client";

import { useEffect, useState } from "react";
import { File } from "lucide-react";
import { useQuery } from "convex/react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useAppSelector, useAppDispatch } from "@/lib/hooks";

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@ui/command";
import { api } from "@/convex/_generated/api";
import { onClose, toggle } from "@/lib/features/searchSlice";

const SearchCommand = () => {
  const { user } = useUser();
  const router = useRouter();
  const documents = useQuery(api.documents.getSearch);
  const { isOpen } = useAppSelector((state) => state.search);
  const dispatch = useAppDispatch();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        dispatch(toggle());
      }
    };

    document.addEventListener("keydown", down);

    return () => document.removeEventListener("keydown", down);
  }, [toggle]);

  const handleSelect = (id: string) => {
    router.push(`documents/${id}`);
    dispatch(onClose());
  };

  if (!isMounted) return null;

  return (
    <CommandDialog open={isOpen} onOpenChange={() => dispatch(onClose())}>
      <Command>
        <CommandInput placeholder={`Search ${user?.fullName}'s Notion Clone`} />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {documents !== undefined && documents.length > 0 && (
            <CommandGroup heading="Documents">
              {documents?.map((document) => (
                <CommandItem
                  key={document._id}
                  value={`${document._id}-${document.title}`}
                  title={document.title}
                  onSelect={() => handleSelect(document._id)}
                >
                  {document.icon ? (
                    <p className="text-[18px]">{document.icon}</p>
                  ) : (
                    <File className="w-4 h-4" />
                  )}
                  <span>{document.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}
        </CommandList>
      </Command>
    </CommandDialog>
  );
};

export default SearchCommand;
