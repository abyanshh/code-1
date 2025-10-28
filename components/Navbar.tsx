"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Homepage" },
    { href: "/about", label: "About Us" },
    { href: "/customer", label: "Our Customer" },
    { href: "/news", label: "News & Event" },
  ];

  return (
    <header className="w-full fixed z-50">
      <div className="bg-black/50 backdrop-blur-sm">
        <nav className="container flex justify-between items-center mx-auto py-4 px-4 md:px-8">
          {/* Logo */}
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <Image
              src="/assets/karlin.png"
              alt="logo"
              width={40}
              height={40}
              className="mr-10"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 text-white font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative pb-1 transition-colors duration-300 hover:text-orange-500 ${
                    isActive ? "text-orange-500" : "text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 bottom-0 w-full h-0.5 bg-orange-500 rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Contact Button (Desktop) */}
          <div className="hidden md:block">
            <Button
              asChild
              className="bg-orange-600 hover:bg-orange-700 transition text-white"
            >
              <Link href={"/contact"}>Contact</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/50 backdrop-blur-sm flex flex-col items-center space-y-6 py-6 text-white font-medium animate-in slide-in-from-top-5 duration-500">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`transition-colors duration-300 hover:text-orange-500 ${
                  isActive ? "text-orange-500" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Button
            asChild
            className="bg-orange-600 hover:bg-orange-700 transition text-white w-3/4"
          >
            <Link href={"/contact"} onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </Button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
