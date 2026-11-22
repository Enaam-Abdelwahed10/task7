import { Heart } from "lucide-react";

const products = [
  { id: 1,
     name: { en: "Gentle Face Cleanser", ar: "غسول الوجه اللطيف" },
      image: "https://media.istockphoto.com/id/2211214200/photo/beautiful-woman-washing-her-face.webp?a=1&b=1&s=612x612&w=0&k=20&c=JzWXLsPr4Qkm9fI5jdMJTOSBuRfXJxTUwfn6ex2GOhE=", 
      oldPrice: 60,
       discount: 20 },
  { id: 2,
     name: { en: "Rose Toner", ar: "تونر الورد" },
      image: "https://images.unsplash.com/photo-1770717984664-1c266191d8e4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      oldPrice: 45,
       discount: 10 },
  { id: 3,
     name: { en: "Vitamin C Serum", ar: "سيروم فيتامين C" },
      image: "https://plus.unsplash.com/premium_photo-1679046948909-ab47e96082e7?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      oldPrice: 120, 
      discount: 25 },
  { id: 4,
     name: { en: "Hyaluronic Moisturizer", ar: "مرطب الهيالورونيك" },
      image: "https://images.unsplash.com/photo-1552046122-03184de85e08?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", 
      oldPrice: 80,
       discount: 15 },
  { id: 5,
     name: { en: "SPF50 Sunscreen", ar: "واقي الشمس SPF50" }, 
     image: "https://images.unsplash.com/photo-1623676714504-edd78728155e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      oldPrice: 70, 
      discount: 30 },
  { id: 6, 
    name: { en: "Clay Mask", ar: "ماسك الطين" }, 
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
     oldPrice: 50,
      discount: 10 },
].map((p) => ({ ...p, price: p.oldPrice * (1 - p.discount / 100) }));

function Products({ favorites, addToCart, toggleFavorite, lang, t }) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold text-pink-600 mb-6 text-center">{t.productsTitle}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => {
          const isFav = favorites.some((item) => item.id === product.id);
          return (
            <div key={product.id} className="bg-white rounded-2xl shadow-md overflow-hidden relative hover:shadow-xl transition">
              <button
                onClick={() => toggleFavorite(product)}
                className="absolute top-3 end-3 bg-white/80 rounded-full p-2"
              >
                <Heart
                  size={22}
                  className={isFav ? "text-pink-500" : "text-gray-400"}
                  fill={isFav ? "currentColor" : "none"}
                />
              </button>

              <img src={product.image} alt={product.name[lang]} className="w-full h-56 object-cover" />

              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">{product.name[lang]}</h3>
                <p className="mb-3">
                  <span className="text-pink-600 font-bold text-lg">{product.price.toFixed(2)}₪</span>
                  <span className="text-gray-400 line-through text-sm ms-2">{product.oldPrice}₪</span>
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-xl transition"
                >
                  {t.addToCart}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Products;