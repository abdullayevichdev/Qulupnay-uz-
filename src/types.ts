export interface Product {
  id: string;
  name: string;
  category: 'Birthday Cakes' | 'Wedding Cakes' | 'Kids Cakes' | 'Cupcakes' | 'Desserts' | 'Premium Cakes' | 'Pastries';
  price: number;
  weight: number; // in kg
  flavor: string;
  ingredients: string[];
  prepTime: string;
  deliveryInfo: string;
  rating: number;
  reviewsCount: number;
  image: string;
  stock: number;
  description: string;
}

export interface CustomCakeOrder {
  size: string;
  flavor: string;
  cream: string;
  decoration: string;
  message: string;
  deliveryDate: string;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  items: any[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: 'Click' | 'Payme' | 'Uzum Bank' | 'Cash';
  address: string;
  timestamp: any;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  timestamp: any;
}
