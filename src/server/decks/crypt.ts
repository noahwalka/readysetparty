import { createDecipheriv } from "node:crypto";
import type { Entry } from "@/lib/types";
export interface SealedDeck {
  count: number;
  groups: Record<string, number>;
  iv: string;
  tag: string;
  data: string;
}
export function decodeKey(value: string): Buffer {
  if (!/^[A-Za-z0-9+/]{43}=$/.test(value.trim()))
    throw Error("Invalid After Dark content key");
  return Buffer.from(value.trim(), "base64");
}
export function decryptDeck(
  slug: string,
  sealed: SealedDeck,
  key: Buffer,
): Entry[] {
  const decipher = createDecipheriv(
    "aes-256-gcm",
    key,
    Buffer.from(sealed.iv, "base64"),
  );
  decipher.setAAD(Buffer.from(slug, "utf8"));
  decipher.setAuthTag(Buffer.from(sealed.tag, "base64"));
  const plaintext = Buffer.concat([
    decipher.update(Buffer.from(sealed.data, "base64")),
    decipher.final(),
  ]);
  return JSON.parse(plaintext.toString("utf8")) as Entry[];
}
