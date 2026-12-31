"use client";

import { useParams } from "next/navigation";
import { useQuery } from "convex/react";

import type { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import Title from "../_components/Title";
import Banner from "../_components/Banner";
import Menu from "../_components/Menu";

const Docoument = () => {
  const params = useParams();
  const document = useQuery(api.documents.getById, {
    documentId: params.documentId as Id<"documents">,
  });

  if (document === undefined)
    return (
      <nav className="w-full mt-4 ml-14 mr-10 flex justify-between">
        <Title.Skeleton />
        <Menu.Skeleton />
      </nav>
    );
  if (document === null) return null;

  return (
    <nav className="w-full flex flex-col">
      <div className="mt-4 mx-12 flex justify-between items-center">
        <Title initialData={document} />
        <Menu documentId={document._id} />
      </div>
      {document.isArchived && <Banner documentId={document._id} />}
    </nav>
  );
};

export default Docoument;
