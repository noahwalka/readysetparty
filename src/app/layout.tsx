import type { Metadata } from "next";
import Link from "next/link";
import { Dices } from "lucide-react";
import Nav from "@/components/nav";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "./globals.css";
import "@/components/ratings.css";
export const metadata: Metadata = {
  title: {
    default: "Ready, Set, Party Games",
    template: "%s | Ready, Set, Party Games",
  },
  description:
    "80 in-person party games for one shared phone. Pick a game and play together.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Writing-assistant extensions can add body attributes before hydration. */}
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <footer>
          <div className="wrap footer-inner">
            <span>
              <Dices size={19} />
              Ready, Set, Party Games
            </span>
            <Link href="/games">Game library</Link>
            <Link href="/favorites">Favorites</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
