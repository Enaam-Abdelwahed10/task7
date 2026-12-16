export const SECTIONS = [
  {
    id: "hall",
    title: "مستلزمات الصالة",
    items: [
      { id: "h1", name: "حجز الصالة", price: 6000, unit: "ليلة" },
      { id: "h2", name: "كوشة العرسان", price: 1500, unit: "قطعة" },
      { id: "h3", name: "دي جي وسماعات", price: 1200, unit: "ليلة" },
      { id: "h4", name: "إضاءة وزينة", price: 800, unit: "طقم" },
      { id: "h5", name: "ورد طبيعي للطاولة", price: 60, unit: "طاولة" },
      { id: "h6", name: "تصوير فيديو وفوتو", price: 2000, unit: "ليلة" },
    ],
  },
  {
    id: "dress",
    title: "الفساتين",
    items: [
      { id: "d1", name: "فستان زفاف أبيض", price: 3000, unit: "فستان" },
      { id: "d2", name: "فستان حنّا", price: 900, unit: "فستان" },
      { id: "d3", name: "ثوب فلسطيني مطرز", price: 1200, unit: "ثوب" },
      { id: "d4", name: "طرحة وإكسسوارات", price: 350, unit: "طقم" },
      { id: "d5", name: "بدلة العريس", price: 1000, unit: "بدلة" },
    ],
  },
  {
    id: "food",
    title: "الأكل والحلويات",
    items: [
      { id: "f1", name: "وجبة عشاء", price: 45, unit: "شخص" },
      { id: "f2", name: "كنافة نابلسية", price: 70, unit: "كيلو" },
      { id: "f3", name: "كيكة العرس", price: 600, unit: "كيكة" },
      { id: "f4", name: "حلويات مشكلة", price: 60, unit: "كيلو" },
      { id: "f5", name: "عصير ومشروبات", price: 5, unit: "شخص" },
      { id: "f6", name: "قهوة سادة وتمر", price: 250, unit: "ضيافة" },
    ],
  },
];

export const money = (n) => `${n.toLocaleString("en-US")} $`;