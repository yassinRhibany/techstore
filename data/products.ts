export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
  rating: number;
  featured?: boolean;
};

export const categories = [
  { id: "all", label: "الكل" },
  { id: "laptops", label: "حواسيب" },
  { id: "phones", label: "هواتف" },
  { id: "accessories", label: "ملحقات" },
  { id: "software", label: "برمجيات" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "MacBook Pro 14",
    description:
      "حاسوب محمول بمعالج M3 Pro، شاشة Liquid Retina XDR، و16GB ذاكرة — مثالي للمطورين والمصممين.",
    price: 8999,
    category: "laptops",
    image: "💻",
    inStock: true,
    rating: 4.9,
    featured: true,
  },
  {
    id: "2",
    name: "iPhone 16 Pro",
    description:
      "هاتف ذكي بكamera 48MP، شريحة A18 Pro، وتصميم تيتانيوم — أداء استثنائي للاستخدام اليومي.",
    price: 4999,
    category: "phones",
    image: "📱",
    inStock: true,
    rating: 4.8,
    featured: true,
  },
  {
    id: "3",
    name: "AirPods Pro 2",
    description:
      "سماعات لاسلكية بإلغاء ضوضاء نشط، صوت spatial audio، ومقاومة للماء IPX4.",
    price: 899,
    category: "accessories",
    image: "🎧",
    inStock: true,
    rating: 4.7,
    featured: true,
  },
  {
    id: "4",
    name: "Dell XPS 15",
    description:
      "حاسوب Windows بشاشة OLED 4K، معالج Intel Core i7، و32GB RAM — قوة للعمل الثقيل.",
    price: 7499,
    category: "laptops",
    image: "🖥️",
    inStock: true,
    rating: 4.6,
  },
  {
    id: "5",
    name: "Samsung Galaxy S25",
    description:
      "هاتف Android بشاشة AMOLED 120Hz، كamera AI متقدمة، وبطارية تدوم طوال اليوم.",
    price: 4299,
    category: "phones",
    image: "📲",
    inStock: false,
    rating: 4.5,
  },
  {
    id: "6",
    name: "لوحة مفاتيح ميكانيكية",
    description:
      "لوحة مفاتيح RGB بمفاتيح Cherry MX، تصميم ألومنيوم، واتصال لاسلكي/سلكي.",
    price: 549,
    category: "accessories",
    image: "⌨️",
    inStock: true,
    rating: 4.4,
  },
  {
    id: "7",
    name: "Microsoft 365",
    description:
      "اشتراك سنوي لـ Word، Excel، PowerPoint، Outlook، و1TB تخزين OneDrive.",
    price: 399,
    category: "software",
    image: "📦",
    inStock: true,
    rating: 4.3,
  },
  {
    id: "8",
    name: "Adobe Creative Cloud",
    description:
      "حزمة كاملة: Photoshop، Illustrator، Premiere Pro، After Effects — اشتراك سنوي.",
    price: 2399,
    category: "software",
    image: "🎨",
    inStock: true,
    rating: 4.8,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("ar-SA", {
    style: "currency",
    currency: "SAR",
    maximumFractionDigits: 0,
  }).format(price);
}
