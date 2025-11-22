// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isCatalog = pathname.startsWith("/catalog");

  const closeMobile = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        {/* Logo */}
        <Link href="/" className="navbar__logo" onClick={closeMobile}>
          MRT Supplier
        </Link>

        {/* Desktop menu */}
        <div className="navbar__menu">
          <Link
            href="/"
            className={`navbar__link ${
              isHome ? "navbar__link--active" : ""
            }`}
          >
            Home
          </Link>
          <Link
            href="/catalog"
            className={`navbar__link ${
              isCatalog ? "navbar__link--active" : ""
            }`}
          >
            Catalog
          </Link>
          <a href="#brands" className="navbar__link">
            Brands
          </a>
          <a href="#industries" className="navbar__link">
            Industries
          </a>
          <a href="#quote" className="navbar__link">
            Contact
          </a>
        </div>

        {/* CTA */}
        <a href="#quote" className="navbar__cta btn btn--primary">
          ขอใบเสนอราคา
        </a>

        {/* Mobile hamburger */}
        <button
          className="navbar__hamburger"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="navbar__mobile">
          <Link href="/" className="navbar__mobile-link" onClick={closeMobile}>
            Home
          </Link>
          <Link
            href="/catalog"
            className="navbar__mobile-link"
            onClick={closeMobile}
          >
            Catalog
          </Link>
          <a
            href="#brands"
            className="navbar__mobile-link"
            onClick={closeMobile}
          >
            Brands
          </a>
          <a
            href="#industries"
            className="navbar__mobile-link"
            onClick={closeMobile}
          >
            Industries
          </a>
          <a
            href="#quote"
            className="navbar__mobile-link"
            onClick={closeMobile}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
