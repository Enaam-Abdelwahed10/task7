import { useState } from "react";
import { LuNavigation } from "react-icons/lu";
export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const isValid = Object.values(form).every((v) => v.trim() !== "");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data:", form);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass =
    "w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-purple-500";

  return (
    <section id="contact" className="mx-auto max-w-xl p-6">
      <h2 className="mb-4 text-2xl font-bold">اتصل بنا</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={form.name} onChange={handleChange}
          placeholder="الاسم" className={inputClass} />

        <input name="email" type="email" value={form.email} onChange={handleChange}
          placeholder="الإيميل" className={inputClass} />

        <input name="subject" value={form.subject} onChange={handleChange}
          placeholder="الموضوع" className={inputClass} />

        <textarea name="message" rows="5" value={form.message} onChange={handleChange}
          placeholder="الرسالة" className={inputClass} />

        <button
          type="submit"
          disabled={!isValid}
          className= " flex items-center justify-center gap-2 w-full rounded-md bg-purple-600 py-2 text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50">
                        <LuNavigation  size={20}/> إرسال
        </button>
      </form>
    </section>
  );
}