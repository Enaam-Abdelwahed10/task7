import { useEffect, useState } from "react";
import { SECTIONS, money } from "./data";
import Navbar from "./components/Navbar";
import HallPage from "./pages/HallPage";
import DressPage from "./pages/DressPage";
import FoodPage from "./pages/FoodPage";
import InvoicePage from "./pages/InvoicePage";

const STORAGE_KEY = "wedding-qty";

const loadQty = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
};

export default function App() {
  const [page, setPage] = useState(0);
  const [qty, setQty] = useState(loadQty);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(qty));
    } catch{   
    }
  }, [qty]);

  const setItem = (id, value) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.floor(Number(value) || 0)) }));

  const total = SECTIONS.flatMap((s) => s.items).reduce(
    (sum, i) => sum + (qty[i.id] || 0) * i.price,
    0
  );

  const reset = () => {
    setQty({});
    setPage(0);
  };

  const props = { qty, setItem, onNext: () => setPage(page + 1) };
  const pages = [
    <HallPage {...props} />,
    <DressPage {...props} />,
    <FoodPage {...props} />,
    <InvoicePage qty={qty} total={total} onReset={reset} />,
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-emerald-950 text-stone-900 pb-28">
      <Navbar page={page} setPage={setPage} />
      <main className="max-w-2xl mx-auto bg-white rounded-t-3xl p-5">{pages[page]}</main>
      <div className="fixed bottom-0 inset-x-0 bg-amber-200 text-emerald-950 p-4 text-center font-bold text-lg">الإجمالي : {money(total)}
      </div>
    </div>
  );
}

