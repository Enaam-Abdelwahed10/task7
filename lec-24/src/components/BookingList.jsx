import { money } from "../data";

export default function BookingList({ section, qty, setItem, onNext }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-3">حجز {section.title}</h2>
      <ul className="divide-y divide-stone-200">
        {section.items.map((item) => {
          const count = qty[item.id] || 0;
          return (
            <li key={item.id} className="flex items-center justify-between gap-3 py-4">
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-stone-500">
                  {money(item.price)} / {item.unit}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setItem(item.id, count - 1)}
                  className="w-9 h-9 rounded-full bg-stone-100 text-xl"
                >
                  −
                </button>
                <input
                  type="number"
                  min="0"
                  value={count}
                  onChange={(e) => setItem(item.id, e.target.value)}
                  className="w-16 text-center border border-stone-300 rounded-lg py-1"
                />
                <button
                  onClick={() => setItem(item.id, count + 1)}
                  className="w-9 h-9 rounded-full bg-emerald-800 text-white text-xl"
                >
                  +
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <button
        onClick={onNext}
        className="w-full mt-4 bg-emerald-800 text-white font-bold py-3 rounded-xl"
      >
        التالي
      </button>
    </div>
  );
}