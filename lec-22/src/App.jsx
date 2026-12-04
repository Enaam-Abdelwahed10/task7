import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AlertTriangle } from "lucide-react";
import Header from "./components/Header";
import Products from "./components/Products";
import { translations } from "./components/Translations"; 
import { getSaved } from "./components/Storage"; 

const CART_LIMIT = 1000; 

function App() {
  const [cart, setCart] = useState(() => getSaved("cart"));
  const [favorites, setFavorites] = useState(() => getSaved("favorites"));
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light"); 
  const [open, setOpen] = useState(null); 

  const t = translations[lang];
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const isFull = total >= CART_LIMIT;

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light"); 
  const addToCart = (product) => {
    if (isFull) return;
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    toast.success(t.addedToCart(product.name[lang]));
  };

  const removeFromCart = (id) => {
    const product = cart.find((item) => item.id === id);
    setCart(cart.filter((item) => item.id !== id));
    toast.error(t.removedFromCart(product.name[lang]));
  };

  const toggleFavorite = (product) => {
    const exists = favorites.find((item) => item.id === product.id);
    if (exists) {
      setFavorites(favorites.filter((item) => item.id !== product.id));
      toast.info(t.removedFromFav(product.name[lang]));
    } else {
      setFavorites([...favorites, product]);
      toast.success(t.addedToFav(product.name[lang]));
    }
  };
  return (
    <div className="min-h-screen bg-pink-50 dark:bg-neutral-900 transition-colors">
      <Header
        cart={cart}
        favorites={favorites}
        removeFromCart={removeFromCart}
        toggleFavorite={toggleFavorite}
        lang={lang}
        toggleLang={toggleLang}
        t={t}
        theme={theme}
        toggleTheme={toggleTheme}
        total={total}
        open={open}
        setOpen={setOpen}
      />
      {isFull && (
        <div className="max-w-6xl mx-auto px-4 mt-4">
          <div
            role="alert"
            className="flex flex-wrap items-center gap-3 rounded-xl border border-pink-500 bg-pink-100 dark:bg-pink-950 p-3 text-gray-800 dark:text-gray-100"
          >
            <AlertTriangle size={22} className="text-pink-500" />
            <div className="flex-1">
              <p className="font-bold">{t.cartFullTitle}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{t.cartFullText(CART_LIMIT)}</p>
            </div>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setOpen("cart");
              }}
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm transition"
            >
              {t.goToCart}
            </button>
          </div>
        </div>
      )}

      <Products
        favorites={favorites}
        addToCart={addToCart}
        toggleFavorite={toggleFavorite}
        lang={lang}
        t={t}
        isFull={isFull}
      />
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        theme="colored"
        rtl={lang === "ar"}
      />
    </div>
  );
}

export default App;
