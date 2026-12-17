import { SECTIONS, money } from "../data";

export default function InvoicePage({ qty, total, onReset }) {
  if (total === 0) {
    return <p className="text-center text-stone-500 py-8">لسا ما اخترت اشي.</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">الفاتورة التفصيلية</h2>
      {SECTIONS.map((s) => {
        const lines = s.items.filter((i) => qty[i.id] > 0);
        if (lines.length === 0) return null;
        const subtotal = lines.reduce((a, i) => a + qty[i.id] * i.price, 0);

        return (
          <section key={s.id} className="mb-6 overflow-x-auto">
            <h3 className="font-bold text-emerald-800 mb-2">{s.title}</h3>
            <table className="w-full text-sm text-right">
              <thead className="border-b-2 border-stone-300">
                <tr>
                  <th className="py-2">الصنف</th>
                  <th>الكمية</th>
                  <th>السعر</th>
                  <th>المجموع</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((i) => (
                  <tr key={i.id} className="border-b border-stone-100">
                    <td className="py-2">{i.name}</td>
                    <td>{qty[i.id]}</td>
                    <td>{money(i.price)}</td>
                    <td>{money(qty[i.id] * i.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-left font-semibold mt-2">مجموع القسم: {money(subtotal)}</p>
          </section>
        );
      })}

      <div className="flex justify-between bg-amber-100 rounded-xl p-4 text-xl font-bold">
        <span>الإجمالي</span>
        <span>{money(total)}</span>
      </div>
      <div className="text-center mt-8 py-6 border-4 border-double border-amber-400 rounded-2xl">
        <p className="text-3xl font-bold text-emerald-800">ألف مبروك! </p>
        <p className="mt-2 text-lg">وشكراً لأنك إجيت ونورتنا</p>
      </div>
      <button onClick={onReset} className="w-full mt-4 border border-stone-300 py-3 rounded-xl">
        امسح الحجز وابدأ من جديد
      </button>
    </div>
  );
}