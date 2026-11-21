import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";
export default function NavItem({ item }) {
  const [open, setOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  if (!hasChildren) {
    return (
      <li>
        <a href={item.link} className="block px-4 py-2 hover:text-purple-600">
          {item.label}
        </a>
      </li>
    );
  }
  return (
    <li className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center gap-1 px-4 py-2 hover:text-purple-600"
      >
        {item.label}
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}><LuChevronDown /></span>
      </button>

      {open && (
        <ul className="bg-white shadow-md rounded-md md:absolute md:top-full md:right-0 md:min-w-40">
          {item.children.map((child) => (
            <NavItem key={child.label} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
}