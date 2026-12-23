"use client";

import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const links = ["About", "Experience", "Projects", "Skills", "Contact"];

export function Header() {
  const [open, setOpen] = useState(false);
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="Sama Sharani Reddy, home">
          <span className="monogram">SR</span><span>Sama Sharani Reddy</span>
        </Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="primary-nav" aria-label="Toggle navigation">
          {open ? <X /> : <Menu />}
        </button>
        <nav id="primary-nav" className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          {links.map((item) => <Link key={item} href={`/#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</Link>)}
          <a className="button button-small" href={`${basePath}/resume/Sama-Sharani-Reddy-Resume.pdf`} target="_blank" rel="noreferrer">Resume <Download size={17} /></a>
        </nav>
      </div>
    </header>
  );
}
