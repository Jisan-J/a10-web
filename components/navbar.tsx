"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

import { useSession } from "@/lib/auth-client"
import DropdownProfile from "./deopdown-profile"
import { FiGrid } from "react-icons/fi"
import { getDashboardPath } from "@/lib/roles"

export function Navbar() {
  const { data: session, isPending } = useSession()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="topbar [&]:[position:sticky] [&]:[top:0] [&]:[z-index:20] [&]:[background:#10111dc2] [&]:[border-bottom:1px_solid_#d5c6ff29] [&]:[box-shadow:0_10px_38px_#05061140,inset_0_1px_0_#ffffff0b] [&]:[backdrop-filter:blur(24px)_saturate(155%)]">
      <div className="shell nav-inner [&]:[height:72px] [&]:[display:flex] [&]:[align-items:center] [&]:[gap:clamp(12px,2vw,28px)] max-[680px]:[&]:[position:relative] max-[680px]:[&]:[height:68px] max-[680px]:[&]:[min-height:68px] max-[680px]:[&]:[gap:10px] max-[380px]:[&]:[gap:6px] [&]:[width:min(100%_-_96px,_1280px)] [&]:[margin-inline:auto] max-[900px]:[&]:[width:calc(100%_-_48px)] max-[680px]:[&]:[width:calc(100%_-_32px)]">
            <button
          type="button"
          className="nav-menu-toggle [&]:[display:none] max-[680px]:[&]:[display:inline-flex] max-[680px]:[&]:[width:40px] max-[680px]:[&]:[height:40px] max-[680px]:[&]:[flex:none] max-[680px]:[&]:[align-items:center] max-[680px]:[&]:[justify-content:center] max-[680px]:[&]:[border:1px_solid_#d5c6ff45] max-[680px]:[&]:[border-radius:11px] max-[680px]:[&]:[color:#f1eaff] max-[680px]:[&]:[background:linear-gradient(145deg,#ffffff12,#a78bfa16)] max-[680px]:[&]:[box-shadow:inset_0_1px_0_#ffffff1a] max-[680px]:[&]:[backdrop-filter:blur(16px)] max-[680px]:[&:hover]:[border-color:#d5b5ff80] max-[680px]:[&:hover]:[background:#a78bfa26] max-[380px]:[&]:[width:36px] max-[380px]:[&]:[height:36px]"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <Menu size={21} aria-hidden="true" />
          )}
        </button>
        <Link
          href="/"
          className="brand [&]:[display:inline-flex] [&]:[align-items:center] [&]:[flex:none] [&]:[gap:10px] [&]:[min-height:44px] [&]:[font:700_25px/1_Space_Grotesk] [&]:[letter-spacing:-.065em] [&_>_span:last-child_>_span]:[color:#c1a5ff] max-[680px]:[&]:[gap:8px] max-[680px]:[&]:[font-size:22px] max-[380px]:[&]:[gap:6px] max-[380px]:[&]:[font-size:20px]"
          aria-label="PixelMart home"
          onClick={closeMenu}
        >
          <span className="brand-mark hidden md:flex justify-center [&]:[width:38px] [&]:[height:38px] [&]:[display:grid] [&]:[place-items:center] [&]:[color:#fff] [&]:[border-radius:10px] [&]:[background:linear-gradient(145deg,#9555ff,#6325cc)] [&]:[border:1px_solid_#c5a2ff65] [&]:[box-shadow:inset_0_1px_0_#fff3,0_5px_20px_#7427d04d] max-[680px]:[&]:[width:34px] max-[680px]:[&]:[height:34px] max-[380px]:[&]:[width:32px] max-[380px]:[&]:[height:32px]">
            <FiGrid size={23} className=" shrink-0" aria-hidden="true" />
          </span>
          <span>
            Pixel<span>Mart</span>
          </span>
        </Link>

        <nav
          id="primary-navigation"
          className={`nav-links${isMenuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link href="/" onClick={closeMenu}>
            Home
          </Link>
          <Link href="/products" onClick={closeMenu}>
            Explore Products
          </Link>
          <Link href="/become-a-seller" onClick={closeMenu}>
            Become a Seller
          </Link>
          <Link href="/about" onClick={closeMenu}>
            About
          </Link>
          <Link href="/contact" onClick={closeMenu}>
            Contact
          </Link>
          {session?.user && (
            <Link
              href={getDashboardPath(session.user.role)}
              onClick={closeMenu}
            >
              Dashboard
            </Link>
          )}

          {!session?.user && !isPending && (
            <Link
              href="/register/"
              className="mobile-sign-up-link"
              onClick={closeMenu}
            >
              Create an account
            </Link>
          )}
        </nav>

        <div className="nav-actions [&]:[display:flex] [&]:[flex:none] [&]:[align-items:center] [&]:[justify-content:flex-end] max-[680px]:[&]:[margin-left:auto]">
          {session?.user ? (
            <div className="nav-profile [&_[data-slot=avatar]]:[width:40px] [&_[data-slot=avatar]]:[height:40px] [&_[data-slot=avatar]]:[border:1px_solid_#d5b5ff68] [&_[data-slot=avatar]]:[box-shadow:0_0_18px_#a855f733]">
              <DropdownProfile />
            </div>
          ) : isPending ? (
            <span className="nav-auth-placeholder [&]:[width:40px] [&]:[height:40px] [&]:[border:1px_solid_#d5c6ff2e] [&]:[border-radius:50%] [&]:[background:linear-gradient(110deg,#ffffff08,#a78bfa22,#ffffff08)]" aria-hidden="true" />
          ) : (
            <div className="nav-auth-actions [&]:[display:flex] [&]:[align-items:center] [&]:[gap:8px] max-[680px]:[&]:[gap:0]">
              <Link
                href="/login/"
                className="nav-auth-button nav-sign-in [&]:[border-color:#d6b5ff65] [&]:[background:linear-gradient(110deg,#8b5cf6e8,#a855f7db_58%,#c05b9be0)] [&]:[box-shadow:inset_0_1px_0_#ffffff35,0_5px_18px_#7545c54a] [&:hover]:[box-shadow:inset_0_1px_0_#ffffff40,0_8px_24px_#7545c56b] [&:hover]:[transform:translateY(-1px)] max-[680px]:[&]:[min-height:40px] max-[680px]:[&]:[padding-inline:12px] max-[380px]:[&]:[min-height:38px] max-[380px]:[&]:[padding-inline:8px] [&]:[display:inline-flex] [&]:[min-height:40px] [&]:[align-items:center] [&]:[justify-content:center] [&]:[padding:0_15px] [&]:[border:1px_solid_transparent] [&]:[border-radius:11px] [&]:[color:#fff] [&]:[font-weight:800] [&]:[white-space:nowrap] [&]:[transition:background_.18s,border-color_.18s,box-shadow_.18s,transform_.18s]"
                onClick={closeMenu}
              >
                Sign in
              </Link>
              <Link
                href="/register/"
                className="nav-auth-button nav-sign-up [&]:[border-color:#d5c6ff3d] [&]:[background:#ffffff09] [&]:[color:#e7defd] [&]:[backdrop-filter:blur(16px)] [&:hover]:[border-color:#d5b5ff85] [&:hover]:[background:#a78bfa20] max-[680px]:[&]:[display:none] [&]:[display:inline-flex] [&]:[min-height:40px] [&]:[align-items:center] [&]:[justify-content:center] [&]:[padding:0_15px] [&]:[border:1px_solid_transparent] [&]:[border-radius:11px] [&]:[color:#fff] [&]:[font-weight:800] [&]:[white-space:nowrap] [&]:[transition:background_.18s,border-color_.18s,box-shadow_.18s,transform_.18s]"
                onClick={closeMenu}
              >
                Sign up
              </Link>
            </div>
          )}
        </div>

    
      </div>
    </header>
  )
}
