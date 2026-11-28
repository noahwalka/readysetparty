// Search the same text a browser would recover from inline Flight data, script
// strings and escaped HTML. This reads build artifacts without evaluating them.
export function decodedForInspection(raw: string): string {
  const html: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
    nbsp: " ",
  };
  const codepoint = (n: number, original: string) =>
    n <= 0x10ffff && n >= 0 ? String.fromCodePoint(n) : original;
  return raw
    .replace(
      /&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi,
      (match, token: string) => {
        if (token[0] !== "#") return html[token.toLowerCase()];
        return codepoint(
          token[1]?.toLowerCase() === "x"
            ? parseInt(token.slice(2), 16)
            : Number(token.slice(1)),
          match,
        );
      },
    )
    .replace(
      /\\u\{([\da-f]{1,6})\}|\\u([\da-f]{4})|\\x([\da-f]{2})/gi,
      (match, a, b, c) => codepoint(parseInt(a || b || c, 16), match),
    )
    .replace(/\\+(["'])/g, "$1");
}
