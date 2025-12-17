export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  imageUrl: string;
  category: string;
  tags?: string[];
  features?: string[];
  isPopular?: boolean;
}

export interface Order {
  id: string;
  productId: string;
  status: 'pending' | 'paid' | 'failed';
  amount: number;
  currency: string;
  buyerEmail?: string;
  refCode?: string;
  createdAt: string;
  digitalKey?: string; // Revealed after payment
  downloadUrl?: string; // Revealed after payment
}

export interface CreateOrderRequest {
  productId: string;
  buyerEmail?: string;
  refCode?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
