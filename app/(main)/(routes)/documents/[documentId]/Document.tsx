"use client";

import { useParams } from "next/navigation";
import { useQuery } from "convex/react";

import type { Id } from "@/convex/_generated/dataModel";
import { api } from "@/convex/_generated/api";
import Title from "../_components/Title";

const Docoument = () => {
  const params = useParams();
  const document = useQuery(api.documents.getById, {
    documentId: params.documentId as Id<"documents">,
  });

  if (document === undefined) return <Title.Skeleton />;
  if (document === null) return null;

  return <Title initialData={document} />;
};

export default Docoument;
