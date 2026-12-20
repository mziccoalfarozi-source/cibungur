"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { desaData } from "@/data/desa";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/potensi", label: "Potensi" },
  { href: "/berita", label: "Berita" },
  { href: "/layanan", label: "Layanan" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Navigasi Utama"
          className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/85 px-3 py-2 shadow-sm backdrop-blur-md"
        >
          {/* Kiri: Logo & Nama Desa */}
          <Link
            href="/"
            className="flex items-center gap-2.5 pl-1.5 pr-2 py-1 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <img
              src="/images/logo-tasikmalaya.jpg"
              alt="Logo Kabupaten Tasikmalaya"
              className="h-9 w-9 shrink-0 object-contain"
            />
            <span className="text-sm font-bold tracking-wide text-slate-900 uppercase sm:text-base">
              DESA {desaData.identitas.nama}
            </span>
          </Link>

          {/* Tengah: Menu Desktop */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-blue-50 text-blue-600 font-semibold"
                        : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Kanan: Tombol CTA Kontak Desa + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/kontak"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Kontak Desa</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              className="inline-flex md:hidden items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-50"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Menu Dropdown Kapsul Mobile */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-slate-200/80 bg-white/95 p-3 shadow-lg backdrop-blur-md md:hidden">
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-blue-50 text-blue-600 font-semibold"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2 border-t border-slate-100 mt-1 sm:hidden">
                <Link
                  href="/kontak"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Kontak Desa</span>
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
