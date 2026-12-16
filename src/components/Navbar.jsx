import { SECTIONS } from "../data";

const TITLES = [...SECTIONS.map((s) => s.title), "الفاتورة"];

export default function Navbar({ page, setPage }) {
  return (
    <header className="text-center text-amber-200 px-4 pt-8 pb-5">
      <h1 className="text-3xl font-bold">حساب تكاليف الفرح</h1>
      <nav className="flex flex-wrap justify-center gap-2 mt-5">
        {TITLES.map((title, i) => (
          <button
            key={title}
            onClick={() => setPage(i)}
            className={`px-4 py-2 rounded-full text-sm border border-amber-200 ${
              page === i ? "bg-amber-200 text-emerald-950 font-bold" : "text-amber-100"
            }`}
          >
            {title}
          </button>
        ))}
      </nav>
    </header>
  );
}