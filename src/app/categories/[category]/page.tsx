import { notFound } from "next/navigation";
import Library from "@/components/library";
import { categories, categorySlug } from "@/lib/registry";
type Props = { params: Promise<{ category: string }> };
export const generateStaticParams = () =>
  categories.map((c) => ({ category: categorySlug(c) }));
async function find({ params }: Props) {
  const { category } = await params;
  return categories.find((c) => categorySlug(c) === category) ?? notFound();
}
export async function generateMetadata(p: Props) {
  const c = await find(p);
  return {
    title: c + " party games",
    description: "Browse " + c.toLowerCase() + " games for your group.",
  };
}
export default async function Page(p: Props) {
  const c = await find(p);
  return <Library initialCategory={c} key={c} />;
}
