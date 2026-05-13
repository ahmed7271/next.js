import { Product } from "@/types/shop";

export const products: Product[] = [
  {
    id: "p-1",
    name: "Everyday Backpack",
    category: "Bags",
    price: 48,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=900&auto=format&fit=crop",
    shortDescription: "A light backpack for daily study, work, and short trips.",
    description:
      "This simple backpack has a padded laptop space, two front pockets, and strong shoulder straps. It is a good choice for students who need something practical without too many complicated features.",
    rating: 4.5,
    stock: 12,
  },
  {
    id: "p-2",
    name: "Wireless Headphones",
    category: "Electronics",
    price: 79,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=900&auto=format&fit=crop",
    shortDescription: "Comfortable headphones with clear sound and soft cushions.",
    description:
      "These wireless headphones are made for music, meetings, and online classes. The battery lasts for many hours and the design is lightweight enough for everyday use.",
    rating: 4.7,
    stock: 8,
  },
  {
    id: "p-3",
    name: "Minimal Desk Lamp",
    category: "Home",
    price: 35,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=900&auto=format&fit=crop",
    shortDescription: "A clean desk lamp with warm light for evening work.",
    description:
      "This lamp keeps your desk bright without taking too much space. It has a simple modern look, so it fits bedrooms, offices, and study corners.",
    rating: 4.2,
    stock: 20,
  },
  {
    id: "p-4",
    name: "Cotton T-Shirt",
    category: "Fashion",
    price: 22,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop",
    shortDescription: "Soft cotton t-shirt for a relaxed casual style.",
    description:
      "A basic cotton t-shirt that is easy to match with jeans, shorts, or jackets. It is breathable and comfortable for daily wear.",
    rating: 4.1,
    stock: 35,
  },
  {
    id: "p-5",
    name: "Ceramic Coffee Mug",
    category: "Home",
    price: 14,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?q=80&w=900&auto=format&fit=crop",
    shortDescription: "A sturdy mug for coffee, tea, and hot chocolate.",
    description:
      "This ceramic mug has a smooth finish and a comfortable handle. It is useful at home, in the office, or as a small gift for a friend.",
    rating: 4.4,
    stock: 50,
  },
  {
    id: "p-6",
    name: "Smart Watch",
    category: "Electronics",
    price: 99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=900&auto=format&fit=crop",
    shortDescription: "Track steps, time, and notifications from your wrist.",
    description:
      "This beginner-friendly smart watch helps you follow daily movement and receive simple notifications. It has a clean screen and a comfortable strap.",
    rating: 4.6,
    stock: 10,
  },
];

export const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];

export async function getProducts() {
  return products;
}

export async function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
