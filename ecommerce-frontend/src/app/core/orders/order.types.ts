export interface OrderItem {
  id: number;
  quantity: number;
  snapshotPrice: number;
  product: {
    id: number;
    name: string;
    price: number;
    stock: number;
    category: string;
    description?: string;
  };
}

export interface Order {
  id: number;
  shippingAddress: string;
  paymentMethod: string;
  total: number;
  createdAt: string;
  items: OrderItem[];
}
