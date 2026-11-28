"use client";

import { useState } from "react";
import Image from "next/image";
import { siteConfig, navLinks } from "@/config/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection();
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-pill">
        <a className="brand" href="#top">
          <Image
            src={siteConfig.logo}
            alt=""
            width={38}
            height={38}
            priority
            className="h-[38px] w-[38px]"
          />
          {siteConfig.name}
        </a>

        <nav>
          <ul id="menu" className={cn("nav-menu", open && "open")}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className={cn("nav-link", activeId === link.href.slice(1) && "on")}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={close}
                className={buttonVariants({ className: "px-5 py-2.5" })}
              >
                Get in touch
              </a>
            </li>
            <li>
              <ThemeToggle />
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className="icon-btn burger"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((value) => !value)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}