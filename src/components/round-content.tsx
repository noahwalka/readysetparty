"use client";
import { createContext, useContext } from "react";
import type { Entry } from "@/lib/types";
export const RoundContent = createContext<Entry[] | null>(null);
export function useRoundCards<T extends Entry = Entry>(): T[] {
  const cards = useContext(RoundContent);
  if (cards === null) throw new Error("Missing round content");
  return cards as T[];
}
