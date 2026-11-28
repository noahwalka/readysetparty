"use client";
import { Shuffle } from "lucide-react";
import { useRouter } from "next/navigation";
export default function Surprise({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  return (
    <button
      disabled={!slugs.length}
      className="secondary"
      onClick={() =>
        router.push("/games/" + slugs[Math.floor(Math.random() * slugs.length)])
      }
    >
      <Shuffle size={17} />
      Surprise us
    </button>
  );
}
