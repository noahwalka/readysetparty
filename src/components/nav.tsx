"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, House, LayoutGrid } from "lucide-react";
import { usePrefs } from "@/lib/local";
export default function Nav() {
  const path = usePathname(),
    prefs = usePrefs();
  return (
    <header className="site-header">
      <div className="wrap nav-inner">
        <Link
          className="brand"
          href="/"
          aria-label="Ready, Set, Party Games home"
        >
          <Image
            src="/art/logo.webp"
            priority
            sizes="145px"
            width={145}
            height={61}
            alt="Ready, Set, Party Games"
          />
        </Link>
        <nav aria-label="Main navigation">
          <Link
            className={path === "/" ? "active" : ""}
            aria-current={path === "/" ? "page" : undefined}
            href="/"
          >
            <House size={16} />
            Home
          </Link>
          <Link
            className={
              path.startsWith("/games") || path.startsWith("/categories")
                ? "active"
                : ""
            }
            href="/games"
          >
            <LayoutGrid size={16} />
            Game library
          </Link>
        </nav>
        <Link
          href="/favorites"
          aria-label="Favorites"
          className={"saved-nav " + (path === "/favorites" ? "active" : "")}
        >
          <Bookmark size={16} />
          <span>Favorites</span>
          {prefs.favorites.length > 0 && <b>{prefs.favorites.length}</b>}
        </Link>
      </div>
    </header>
  );
}
