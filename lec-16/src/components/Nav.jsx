import { useState } from "react";
import { navData } from "../data/navData";
import NavItem from "./NavItem";
import { LuAlignJustify } from "react-icons/lu";
import { LuBaggageClaim } from "react-icons/lu";
export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <a href="#home" className="text-xl font-bold text-purple-700">
          <LuBaggageClaim  size={25}/>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl md:hidden"
          aria-label="toggle menu"
        >
          {menuOpen ? "x" :
          <LuAlignJustify /> }
        </button>
        <ul
          className={`
            ${menuOpen ? "flex" : "hidden"}
            absolute left-0 top-full w-full flex-col bg-white p-4 shadow
            md:static md:flex md:w-auto md:flex-row md:p-0 md:shadow-none
          `}
        >
          {navData.map((item) => (
            <NavItem key={item.label} item={item} />
          ))}
        </ul>
      </nav>
    </header>
  );
}