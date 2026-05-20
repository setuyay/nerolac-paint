export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  finishes: string[];
  featuredColors: string[];
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  colors: string[];
}

export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  category: string;
  code: string;
  finish?: string;
  description?: string;
  applications?: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  cta: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  phone: string;
  email?: string;
  hours: string;
  lat: number;
  lng: number;
  type: "flagship" | "dealer" | "express";
}

export interface PaintProductSize {
  volume: string;
  price: number;
}

export interface PaintProduct {
  id: string;
  name: string;
  categoryId: string;
  price: number;
  priceUnit: string;
  sizes: PaintProductSize[];
  sku: string;
  description: string;
  coverage: string;
  finish: "matte" | "glossy" | "satin" | "semi-gloss";
  inStock: boolean;
  image?: string;
  featuredColors?: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  inquiryType: "general" | "product" | "dealer" | "service" | "feedback";
  subject: string;
  message: string;
}
