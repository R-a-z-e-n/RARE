import db from '../database/db';

export interface User {
  id?: number;
  email: string;
  password?: string;
  role?: string;
}

export interface Service {
  id?: number;
  name: string;
  description: string;
}

export interface Product {
  id?: number;
  name: string;
  price: number;
}

export interface Booking {
  id?: number;
  userId: number;
  serviceId: number;
  status: string;
  date: string;
}

export interface Wishlist {
  id?: number;
  userId: number;
  productId: number;
}

// Helper models could go here, but since this is SQLite, we'll use DB queries in controllers
