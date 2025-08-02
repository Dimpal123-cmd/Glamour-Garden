"use client";

import Link from 'next/link';
import { useState } from 'react';
import { NavLinks } from './NavLinks.js';

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <nav className="fixed top-0 left-0 w-full px-6 py-4 flex justify-between items-center bg-transparent backdrop-blur-0 z-50">
      <div className="text-2xl font-bold text-white">
        <Link href="/">Dream.</Link>
      </div>

      <div className="hidden md:flex space-x-6 items-center">
        {NavLinks.map((item, index) => (
          <div
            key={index}
            className="relative group"
            onMouseEnter={() => setOpenDropdown(index)}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href={item.href}
              className="text-white hover:text-gray-200 transition"
            >
              {item.label}
            </Link>

            {item.dropdown && openDropdown === index && (
              <div className="absolute top-full left-0 mt-2 w-40 bg-white shadow-lg rounded-md py-2">
                {item.dropdown.map((subItem, i) => (
                  <Link
                    key={i}
                    href={subItem.href}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black"
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div>
        <Link href="/login">
          <button className="bg-white text-black px-5 py-2 rounded hover:bg-gray-100 transition">
            Let's talk
          </button>
        </Link>
      </div>
    </nav>
  );
}
