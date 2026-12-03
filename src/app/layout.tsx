import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/nav";
import { SavedGamesProvider } from "@/components/saved-games";
import { authConfig } from "@/lib/auth-server";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "./globals.css";
import "./home.css";
import "@/components/ratings.css";
import "@/components/sidebar.css";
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
        <SavedGamesProvider enabled={Boolean(authConfig())}>
          <Nav>
            <main id="main">{children}</main>
            <footer>
              <div className="wrap footer-inner">
                <Link
                  href="/"
                  className="footer-brand"
                  aria-label="Ready, Set, Party Games home"
                >
                  <Image
                    src="/art/logo.webp"
                    width={560}
                    height={256}
                    alt=""
                    sizes="100px"
                  />
                </Link>
                <Link href="/games">Game library</Link>
                <Link href="/favorites">Favorites</Link>
              </div>
            </footer>
          </Nav>
        </SavedGamesProvider>
      </body>
    </html>
  );
}
