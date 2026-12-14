import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getUnit } from "@/lib/data";
import { parseSearch } from "@/lib/search";
import { BookingFlow } from "./BookingFlow";

export const metadata: Metadata = { title: "Book" };

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

// Guest journey steps 6 to 8: sign in, book and pay (eSewa or pay on arrival), confirmation.
export default async function BookPage({ params, searchParams }: Props) {
  const unit = getUnit((await params).id);
  if (!unit) notFound();
  const sp = await searchParams;
  const score = Number(Array.isArray(sp.score) ? sp.score[0] : sp.score) || undefined;
  return <BookingFlow unit={unit} search={parseSearch(sp)} score={score} />;
}
