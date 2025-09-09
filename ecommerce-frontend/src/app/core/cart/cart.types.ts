export interface CartItem {
  id: number;
  quantity: number;
  snapshotPrice: number;
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
  };
}
export interface Cart {
  id: number;
  items: CartItem[];
}
