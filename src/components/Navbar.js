"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  
  const isActive = (path) => {
    return pathname === path;
  };

  const getLinkClasses = (path) => {
    if (isActive(path)) {
      return "text-amber-700 dark:text-amber-300 px-3 py-2 text-sm font-semibold border-b-2 border-amber-600";
    }
    return "text-stone-700 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300 px-3 py-2 text-sm font-medium transition-colors";
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-stone-900/80 backdrop-blur-lg border-b border-amber-200/20 dark:border-amber-800/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-amber-900 dark:text-amber-100 hover:text-amber-700 dark:hover:text-amber-200 transition-colors">
              BrewCraft
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/" className={getLinkClasses("/")}>
                Home
              </Link>
              <Link href="/features" className={getLinkClasses("/features")}>
                Features
              </Link>
              <Link href="/about" className={getLinkClasses("/about")}>
                About
              </Link>
              <Link href="/contact" className={getLinkClasses("/contact")}>
                Contact
              </Link>
            </div>
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-stone-700 dark:text-stone-300 hover:text-amber-700 dark:hover:text-amber-300 p-2">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}