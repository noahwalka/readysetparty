import type { SocialCard } from "./content";

export function nextCard(
  order: SocialCard[],
  used: Set<string>,
  group: string,
) {
  return order.find(
    (card) => !used.has(card.id) && (!group || card.group === group),
  );
}
export function afterTurn(index: number, names: string[]) {
  return (index + 1) % names.length;
}
