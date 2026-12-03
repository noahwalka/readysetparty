"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CircleUserRound,
  Heart,
  History,
  House,
  LayoutGrid,
  LogIn,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UserRoundPlus,
  X,
} from "lucide-react";
import { useSavedGames } from "@/components/saved-games";

const destinations = [
  { href: "/", name: "Home", Icon: House },
  { href: "/games", name: "Game Library", Icon: LayoutGrid },
  { href: "/favorites", name: "Favorites", Icon: Heart },
  { href: "/history", name: "History", Icon: History },
] as const;

const signedOutLinks = [
  { href: "/sign-in", name: "Log in", Icon: LogIn },
  { href: "/sign-up", name: "Sign up", Icon: UserRoundPlus },
] as const;

function SidebarLinks({
  path,
  collapsed = false,
  onNavigate,
}: {
  path: string;
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const { account, accountLoading } = useSavedGames();
  const displayName = account?.displayName.trim() || "";
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join("")
    .toUpperCase();

  function current(href: string) {
    if (path === href) return "page";
    if (
      (href === "/games" &&
        (path.startsWith("/games/") ||
          path.startsWith("/categories/") ||
          path === "/after-dark")) ||
      (href === "/account" && path.startsWith("/account/"))
    ) {
      return "location";
    }
  }

  return (
    <nav className="sidebar-navigation" aria-label="Main navigation">
      <ul className="sidebar-links">
        {destinations.map(({ href, name, Icon }) => (
          <li key={href}>
            <Link
              className="sidebar-link"
              href={href}
              aria-current={current(href)}
              aria-label={collapsed ? name : undefined}
              title={collapsed ? name : undefined}
              onNavigate={onNavigate}
            >
              <Icon size={20} aria-hidden="true" />
              <span className="sidebar-label">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="sidebar-links sidebar-account">
        <li>
          <Link
            className="sidebar-link"
            href="/account"
            aria-current={current("/account")}
            aria-label={collapsed ? "Account" : undefined}
            title={collapsed ? "Account" : undefined}
            onNavigate={onNavigate}
          >
            {initials ? (
              <span className="sidebar-avatar" aria-hidden="true">
                {initials}
              </span>
            ) : (
              <CircleUserRound size={20} aria-hidden="true" />
            )}
            <span className="sidebar-label">
              Account
              {displayName && (
                <small className="sidebar-profile">{displayName}</small>
              )}
            </span>
          </Link>
        </li>
        {!account &&
          !accountLoading &&
          signedOutLinks.map(({ href, name, Icon }) => (
            <li key={href}>
              <Link
                className="sidebar-link"
                href={href}
                aria-current={current(href)}
                aria-label={collapsed ? name : undefined}
                title={collapsed ? name : undefined}
                onNavigate={onNavigate}
              >
                <Icon size={20} aria-hidden="true" />
                <span className="sidebar-label">{name}</span>
              </Link>
            </li>
          ))}
      </ul>
    </nav>
  );
}

export default function Nav({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    drawer.current?.close();
  }, [path]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches && !document.querySelector("main .live-game")) {
        drawer.current?.close();
      }
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    drawer.current?.showModal();
    setDrawerOpen(true);
  }

  function closeMenu() {
    drawer.current?.close();
  }

  return (
    <div className="site-shell">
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
          <button
            ref={menuButton}
            className="sidebar-menu-button"
            type="button"
            aria-label="Open menu"
            aria-controls="mobile-sidebar"
            aria-expanded={drawerOpen}
            aria-haspopup="dialog"
            onClick={openMenu}
          >
            <Menu size={21} aria-hidden="true" />
            Menu
          </button>
        </div>
      </header>
      <div className="site-frame" data-sidebar-collapsed={collapsed}>
        <aside className="sidebar-desktop" id="desktop-sidebar">
          <button
            className="sidebar-collapse sidebar-icon-button"
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-controls="desktop-sidebar"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={19} aria-hidden="true" />
            )}
          </button>
          <SidebarLinks path={path} collapsed={collapsed} />
        </aside>
        <div className="site-content">{children}</div>
      </div>
      <dialog
        ref={drawer}
        className="sidebar-drawer"
        id="mobile-sidebar"
        aria-labelledby="sidebar-drawer-title"
        aria-modal="true"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
        onClose={() => {
          setDrawerOpen(false);
          menuButton.current?.focus({ preventScroll: true });
        }}
      >
        <div className="sidebar-drawer-content">
          <div className="sidebar-drawer-header">
            <h2 id="sidebar-drawer-title">Menu</h2>
            <button
              className="sidebar-icon-button"
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <SidebarLinks path={path} onNavigate={closeMenu} />
        </div>
      </dialog>
    </div>
  );
}
