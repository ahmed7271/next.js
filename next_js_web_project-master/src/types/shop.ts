export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  shortDescription: string;
  description: string;
  rating: number;
  stock: number;
};

export type CartItem = Product & {
  quantity: number;
};

export type Order = {
  id: string;
  date: string;
  total: number;
  status: "Delivered" | "Processing" | "Cancelled";
};

export type AppUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  orders: Order[];
};
