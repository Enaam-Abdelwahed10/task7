const control =
  "w-full border border-pink-200 dark:border-neutral-600 bg-pink-50 dark:bg-neutral-700 rounded-lg px-3 py-2 text-sm focus:outline-2 focus:outline-pink-500";
const label = "text-sm text-gray-500 dark:text-gray-400";

function Filters({ t, filters, setFilters, categories, onReset }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <aside className="bg-white dark:bg-neutral-800 rounded-2xl shadow-md p-4 h-fit md:sticky md:top-20">
      <h3 className="font-bold text-pink-600 dark:text-pink-400 mb-4">{t.filters}</h3>

      <label className="flex flex-col gap-1.5 mb-4">
        <span className={label}>{t.searchName}</span>
        <input
          type="search"
          className={control}
          value={filters.name}
          placeholder={t.searchPlaceholder}
          onChange={(e) => update("name", e.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5 mb-4">
        <span className={label}>{t.category}</span>
        <select
          className={control}
          value={filters.category}
          onChange={(e) => update("category", e.target.value)}
        >
          <option value="all">{t.allCategories}</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {t.categories[c]}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-1.5 mb-4">
        <span className={label}>{t.price} ($)</span>
        <div className="flex gap-2">
          <input
            type="number"
            min="0"
            className={control}
            placeholder={t.min}
            aria-label={t.min}
            value={filters.minPrice}
            onChange={(e) => update("minPrice", e.target.value)}
          />
          <input
            type="number"
            min="0"
            className={control}
            placeholder={t.max}
            aria-label={t.max}
            value={filters.maxPrice}
            onChange={(e) => update("maxPrice", e.target.value)}
          />
        </div>
      </div>

      <label className="flex flex-col gap-1.5 mb-5">
        <span className={label}>{t.rating}</span>
        <select
          className={control}
          value={filters.minRating}
          onChange={(e) => update("minRating", Number(e.target.value))}
        >
          <option value={0}>{t.anyRating}</option>
          <option value={4}> * 4 {t.andUp}</option>
          <option value={4.5}>* 4.5 {t.andUp}</option>
          <option value={4.8}> * 4.8 {t.andUp}</option>
        </select>
      </label>

      <button
        onClick={onReset}
        className="w-full border border-pink-500 text-pink-600 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-neutral-700 py-2 rounded-xl text-sm transition"
      >
        {t.reset}
      </button>
    </aside>
  );
}
export default Filters;