"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, LayoutGrid } from "lucide-react";
import PartyWave from "./party-wave";

export default function Nav() {
  const path = usePathname();
  const inLibrary =
    path.startsWith("/games") ||
    path.startsWith("/categories") ||
    path === "/after-dark" ||
    path === "/favorites";

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link
          className="brand"
          href="/"
          aria-label="Ready, Set, Party Games home"
        >
          <Image
            src="/art/logo.webp"
            loading="eager"
            sizes="(max-width: 610px) 100px, (max-width: 1450px) 12vw, 215px"
            width={560}
            height={256}
            alt=""
          />
        </Link>
        <nav aria-label="Main navigation">
          <Link
            className={path === "/" ? "active" : undefined}
            aria-current={path === "/" ? "page" : undefined}
            href="/"
          >
            <House aria-hidden="true" />
            Home
          </Link>
          <Link
            className={inLibrary ? "active" : undefined}
            aria-current={path === "/games" ? "page" : undefined}
            href="/games"
          >
            <LayoutGrid aria-hidden="true" />
            Game Library
          </Link>
        </nav>
      </div>
      <PartyWave edge="header" />
    </header>
  );
}
