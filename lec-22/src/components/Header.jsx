import { Heart, ShoppingCart, Trash2, Languages, Sun, Moon } from "lucide-react";
function Header({
  cart,
  favorites,
  removeFromCart,
  toggleFavorite,
  lang,
  toggleLang,
  t,
  theme, 
  toggleTheme, 
  total,
  open,
  setOpen, 
}) {
  const toggle = (name) => setOpen(open === name ? null : name);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <header className="bg-pink-500 dark:bg-pink-900 text-white shadow-md sticky top-0 z-50 transition-colors">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <h1 className="text-2xl font-bold tracking-wide">{t.storeName}</h1>

        <div className="flex items-center gap-3 sm:gap-5">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full text-sm transition"
          >
            <Languages size={18} />
            {t.langButton}
          </button>
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.lightMode : t.darkMode}
            title={theme === "dark" ? t.lightMode : t.darkMode}
            className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="relative">
            <button onClick={() => toggle("fav")} className="relative">
              <Heart size={26} />
              {favorites.length > 0 && (
                <span className="absolute -top-2 -end-2 bg-white text-pink-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {open === "fav" && (
              <div className="absolute end-0 mt-3 w-72 bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-100 rounded-xl shadow-xl p-3">
                <h3 className="font-bold text-pink-600 dark:text-pink-400 mb-2">{t.favorites}</h3>
                {favorites.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.noFavorites}</p>
                ) : (
                  favorites.map((item) => (
                    <div key={item.id} className="flex items-center gap-2 py-2 border-b last:border-0 dark:border-neutral-700">
                      <img src={item.image} alt={item.name[lang]} className="w-10 h-10 rounded object-cover" />
                      <span className="flex-1 text-sm">{item.name[lang]}</span>
                      <button onClick={() => toggleFavorite(item)} className="text-pink-500 hover:text-red-600">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="relative">
            <button onClick={() => toggle("cart")} className="relative">
              <ShoppingCart size={26} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -end-2 bg-white text-pink-600 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {open === "cart" && (
              <div className="absolute end-0 mt-3 w-72 bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-100 rounded-xl shadow-xl p-3">
                <h3 className="font-bold text-pink-600 dark:text-pink-400 mb-2">{t.cart}</h3>
                {cart.length === 0 ? (
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.emptyCart}</p>
                ) : (
                  <>
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 py-2 border-b last:border-0 dark:border-neutral-700">
                        <img src={item.image} alt={item.name[lang]} className="w-10 h-10 rounded object-cover" />
                        <div className="flex-1 text-sm">
                          <p>{item.name[lang]}</p>
                          <p className="text-gray-500 dark:text-gray-400">
                            {item.qty} * {item.price.toFixed(2)}
                          </p>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-pink-500 hover:text-red-600">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}

                    <div className="flex justify-between pt-3 mt-1 border-t dark:border-neutral-700 font-bold">
                      <span>{t.total}</span>
                      <span className="text-pink-600 dark:text-pink-400">{total.toFixed(2)}$</span>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
