import History from "@/components/history";

export const metadata = {
  title: "History",
  description: "Find games you’ve played and jump back in.",
  robots: { index: false, follow: true },
};

export default function HistoryPage() {
  return <History />;
}
