"use client";

import Link from "next/link";
import { Instagram, MessageCircle, X } from "lucide-react";

const menu = [
  { title: "Home", href: "/" },
  { title: "About", href: "#about" },
  { title: "Services", href: "#services" },
  { title: "Projects", href: "#projects" },
  { title: "Gallery", href: "#gallery" },
  { title: "Contact", href: "#contact" },
];

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[1000000] flex min-h-screen w-full flex-col bg-[#111111] text-white"
      style={{
        display: open ? "flex" : "none",
        touchAction: "manipulation",
        pointerEvents: open ? "auto" : "none",
      }}
    >
      <div className="flex items-center justify-between px-5 py-4">
        <Link href="/" onClick={onClose} className="text-sm font-semibold tracking-[0.35em]">
          CUB SYNDICATE
        </Link>
        <button type="button" onClick={onClose} className="rounded-full p-2" aria-label="Close menu">
          <X size={24} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between px-6 pb-8 pt-8">
        <nav className="space-y-4">
          {menu.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={onClose}
              className="block border-b border-white/10 pb-4 text-3xl font-semibold tracking-[0.08em]"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex items-center gap-4">
          <a
  href="https://instagram.com/cubsyndicate"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-white/20 p-3 transition hover:bg-white hover:text-black"
>
  <Instagram size={18} />
</a>
          <a href="https://wa.me/" target="_blank" rel="noreferrer" className="rounded-full border border-white/20 p-3">
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </div>
  );
}
