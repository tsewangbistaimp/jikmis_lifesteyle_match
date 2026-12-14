import type { Metadata } from "next";
import { parseSearch, parseWeights } from "@/lib/search";
import { SearchResults } from "./SearchResults";

export const metadata: Metadata = { title: "Find a flat" };

// Guest journey step 4: available flats, each with a match score and reasons.
export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  return <SearchResults search={parseSearch(params)} initialWeights={parseWeights(params)} />;
}
