"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[99999] ${
          scroll ? "bg-[#111]/70 backdrop-blur-md" : "bg-black/25 backdrop-blur-sm"
        }`}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <Link href="/">
            <img src="/logo.png" alt="Cub Syndicate" className="h-11 w-auto" />
          </Link>

          <div className="text-center">
           <p
  className="text-[11px] font-medium uppercase tracking-[0.45em] text-white"
  style={{
    WebkitTextStroke: "0.6px #000",
    textShadow: "0 1px 2px rgba(0,0,0,0.4)",
  }}
>
  SINCE 2021
</p>
          </div>

          <button
            type="button"
            onMouseDown={(event) => {
              event.preventDefault();
              setOpen(true);
            }}
            onTouchStart={(event) => {
              event.preventDefault();
              setOpen(true);
            }}
            onClick={() => setOpen(true)}
            className="relative z-[100000] flex h-14 w-14 items-center justify-center rounded-full text-white touch-manipulation active:scale-95"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            style={{ WebkitTapHighlightColor: "transparent", touchAction: "manipulation" }}
          >
            <Menu size={30} />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
