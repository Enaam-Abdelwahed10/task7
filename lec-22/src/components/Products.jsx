import { useEffect, useMemo, useState } from "react";
import { Heart, Star, LayoutGrid, List } from "lucide-react";
import Filters from "./Filters"; 
import { getSaved } from "./Storage"; 

const products = [
  { id: 1,
     name: { en: "Gentle Face Cleanser", ar: "غسول الوجه اللطيف" },
      image: "https://media.istockphoto.com/id/2211214200/photo/beautiful-woman-washing-her-face.webp?a=1&b=1&s=612x612&w=0&k=20&c=JzWXLsPr4Qkm9fI5jdMJTOSBuRfXJxTUwfn6ex2GOhE=", 
      category: "cleanser",
      rating: 4.5,
      oldPrice: 60,
       discount: 20 },
  { id: 2,
     name: { en: "Rose Toner", ar: "تونر الورد" },
      image: "https://images.unsplash.com/photo-1770717984664-1c266191d8e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      category: "toner",
      rating: 4.2,
      oldPrice: 45,
       discount: 10 },
  { id: 3,
     name: { en: "Vitamin C Serum", ar: "سيروم فيتامين C" },
      image: "https://plus.unsplash.com/premium_photo-1679046948909-ab47e96082e7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      category: "serum",
      rating: 4.8,
      oldPrice: 120, 
      discount: 25 },
  { id: 4,
     name: { en: "Hyaluronic Moisturizer", ar: "مرطب الهيالورونيك" },
      image: "https://images.unsplash.com/photo-1552046122-03184de85e08?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      category: "moisturizer",
      rating: 4.6,
      oldPrice: 80,
       discount: 15 },
  { id: 5,
     name: { en: "SPF50 Sunscreen", ar: "واقي الشمس SPF50" }, 
     image: "https://images.unsplash.com/photo-1623676714504-edd78728155e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      category: "sunscreen",
      rating: 4.7,
      oldPrice: 70, 
      discount: 30 },
  { id: 6, 
    name: { en: "Clay Mask", ar: "ماسك الطين" }, 
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
     category: "mask",
     rating: 4.0,
     oldPrice: 50,
      discount: 10 },
].map((p) => ({ ...p, price: p.oldPrice * (1 - p.discount / 100) }));

const categories = ["cleanser", "toner", "serum", "moisturizer", "sunscreen", "mask"]; 
const defaultFilters = { name: "", category: "all", minPrice: "", maxPrice: "", minRating: 0 }; 

function Products({ favorites, addToCart, toggleFavorite, lang, t, isFull }) {
  const [filters, setFilters] = useState(() => ({ ...defaultFilters, ...getSaved("filters", {}) }));
  const [sort, setSort] = useState(() => localStorage.getItem("sort") || "default");
  const [view, setView] = useState(() => localStorage.getItem("view") || "grid");

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [filters]);

  useEffect(() => {
    localStorage.setItem("sort", sort);
  }, [sort]);

  useEffect(() => {
    localStorage.setItem("view", view);
  }, [view]);

  const isList = view === "list";
  const visible = useMemo(() => {
    const q = filters.name.trim().toLowerCase();
    const min = filters.minPrice === "" ? 0 : Number(filters.minPrice);
    const max = filters.maxPrice === "" ? Infinity : Number(filters.maxPrice);

    const list = products.filter(
      (p) =>
        (!q || p.name.en.toLowerCase().includes(q) || p.name.ar.includes(q)) &&
        (filters.category === "all" || p.category === filters.category) &&
        p.price >= min &&
        p.price <= max &&
        p.rating >= filters.minRating
    );
    const sorters = {
      default: () => 0,
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      nameAsc: (a, b) => a.name[lang].localeCompare(b.name[lang], lang),
      ratingDesc: (a, b) => b.rating - a.rating,
    };
    return [...list].sort(sorters[sort] || sorters.default);
  }, [filters, sort, lang]);

  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-6 text-center">{t.productsTitle}</h2>
      <fieldset
        disabled={isFull}
        className={`m-0 min-w-0 border-0 p-0 transition ${
          isFull ? "pointer-events-none select-none opacity-50 grayscale" : ""
        }`}
      >
        <div className="grid gap-6 md:grid-cols-[250px_1fr] md:items-start">
          <Filters
            t={t}
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            onReset={() => setFilters(defaultFilters)}
          />

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {visible.length} {t.results}
              </p>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <span>{t.sortBy}</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="border border-pink-200 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-100 rounded-lg px-2.5 py-2 text-sm"
                  >
                    <option value="default">{t.sortDefault}</option>
                    <option value="priceAsc">{t.sortPriceAsc}</option>
                    <option value="priceDesc">{t.sortPriceDesc}</option>
                    <option value="nameAsc">{t.sortNameAsc}</option>
                    <option value="ratingDesc">{t.sortRatingDesc}</option>
                  </select>
                </label>

                <div role="group" className="flex overflow-hidden rounded-xl border border-pink-200 dark:border-neutral-600">
                  {[
                    { key: "grid", Icon: LayoutGrid, label: t.gridView },
                    { key: "list", Icon: List, label: t.listView },
                  ].map(({ key, Icon, label }) => (
                    <button
                      key={key}
                      onClick={() => setView(key)}
                      aria-label={label}
                      title={label}
                      aria-pressed={view === key}
                      className={`p-2.5 transition ${
                        view === key
                          ? "bg-pink-500 text-white"
                          : "bg-white dark:bg-neutral-800 text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      <Icon size={18} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {visible.length === 0 ? (
              <p className="py-10 text-center text-gray-500 dark:text-gray-400">{t.noResults}</p>
            ) : (
              <div className={isList ? "flex flex-col gap-4" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"}>
                {visible.map((product) => {
                  const isFav = favorites.some((item) => item.id === product.id);
                  return (
                    <div
                      key={product.id}
                      className={`bg-white dark:bg-neutral-800 rounded-2xl shadow-md overflow-hidden relative hover:shadow-xl transition ${
                        isList ? "flex" : ""
                      }`}
                    >
                      <button
                        onClick={() => toggleFavorite(product)}
                        className="absolute top-3 end-3 bg-white/80 dark:bg-neutral-700/80 rounded-full p-2"
                      >
                        <Heart
                          size={22}
                          className={isFav ? "text-pink-500" : "text-gray-400"}
                          fill={isFav ? "currentColor" : "none"}
                        />
                      </button>

                      <img
                        src={product.image}
                        alt={product.name[lang]}
                        className={isList ? "w-36 sm:w-52 object-cover shrink-0" : "w-full h-56 object-cover"}
                      />

                      <div className={`p-4 ${isList ? "flex-1 flex flex-col justify-center text-start" : "text-center"}`}>
                        <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{product.name[lang]}</h3>

                        <p
                          className={`flex items-center gap-1 text-sm text-pink-500 mb-2 ${
                            isList ? "" : "justify-center"
                          }`}
                        >
                          <Star size={14} fill="currentColor" /> {product.rating}
                        </p>

                        <p className="mb-3">
                          <span className="text-pink-600 dark:text-pink-400 font-bold text-lg">{product.price.toFixed(2)}$</span>
                          <span className="text-gray-400 line-through text-sm ms-2">{product.oldPrice}$</span>
                        </p>
                        <button
                          onClick={() => addToCart(product)}
                          disabled={isFull}
                          className={`bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed ${
                            isList ? "self-start px-8" : "w-full"
                          }`}
                        >
                          {isFull ? t.cartFullShort : t.addToCart}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </fieldset>
    </section>
  );
}

export default Products;