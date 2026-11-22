import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/Header";
import Products from "./components/Products";
import { translations } from "./translations";

const getSaved = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
};

function App() {
  const [cart, setCart] = useState(() => getSaved("cart"));
  const [favorites, setFavorites] = useState(() => getSaved("favorites"));
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "en");

  const t = translations[lang];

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

  const toggleLang = () => setLang(lang === "en" ? "ar" : "en");

  const addToCart = (product) => {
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
    <div className="min-h-screen bg-pink-50">
      <Header
        cart={cart}
        favorites={favorites}
        removeFromCart={removeFromCart}
        toggleFavorite={toggleFavorite}
        lang={lang}
        toggleLang={toggleLang}
        t={t}
      />
      <Products
        favorites={favorites}
        addToCart={addToCart}
        toggleFavorite={toggleFavorite}
        lang={lang}
        t={t}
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