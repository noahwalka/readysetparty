import Library from "@/components/library";
export const metadata = {
  title: "Favorites",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <Library onlySaved />;
}
