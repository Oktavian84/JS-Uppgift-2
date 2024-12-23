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
    stock_quantity?: number;
    quantity: number;
  }

  export interface Apidata {
    status: string;
    data: Product[];
  }

  export interface ApiDataProduct {
    status: string;
    data: Product;
  }
