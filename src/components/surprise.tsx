"use client";

import { Shuffle, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Surprise({
  slugs,
  hero = false,
}: {
  slugs: string[];
  hero?: boolean;
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={!slugs.length}
      className="secondary"
      onClick={() =>
        router.push("/games/" + slugs[Math.floor(Math.random() * slugs.length)])
      }
    >
      {hero ? (
        <Sparkles aria-hidden="true" />
      ) : (
        <Shuffle size={17} aria-hidden="true" />
      )}
      {hero ? "Surprise Us" : "Surprise us"}
    </button>
  );
}
