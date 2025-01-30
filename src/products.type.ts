export interface Apidata {
  status: string;
  data: Product[];
}

export interface ApiDataProduct {
  status: string;
  data: Product;
}

export interface ApiDataOrderRespons {
  status: string;
  data: responsOrder;
}

export interface Product {
  id?: number;
  description?: string;
  name: string;
  price: number;
  images: {
    thumbnail?: string;
    large?: string;
  };
  stock_status: string;
  stock_quantity: number;
  quantity: number;
}

interface Items {
  product_id: number,
  qty: number,
  item_price: number,
  item_total: number
}

export interface orderData {
  customer_first_name: string;
  customer_last_name: string;
  customer_address: string;
  customer_city: string;
  customer_postcode: string;
  customer_email: string;
  order_items: Items[];
  order_total: number;
}

export interface responsOrder extends orderData {
 id: number;
 user_id: number;
 order_date: string;
}
