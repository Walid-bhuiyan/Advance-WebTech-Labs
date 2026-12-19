import { Product } from "@/types/product";

const product1: Product = {
    id: 1,
    name: "iPhone 15",
    description: "Apple smartphone with A16 chip",
    price: 999.99,
    stock: 50,
    category: "Electronics",
    isActive: true,
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-01T10:00:00.000Z"
}

const product2: Product = {
    id: 2,
    name: "Samsung TV",
    description: "43 inch smart LED TV",
    price: 499.99,
    stock: 20,
    category: "Electronics",
    isActive: true,
    createdAt: "2026-12-02T10:00:00.000Z",
    updatedAt: "2026-12-02T10:00:00.000Z"
}

const product3: Product = {
    id: 3,
    name: "Running Shoes",
    description: "Lightweight shoes for daily running",
    price: 89.99,
    stock: 100,
    category: "Sports",
    isActive: true,
    createdAt: "2026-12-03T10:00:00.000Z",
    updatedAt: "2026-12-03T10:00:00.000Z"
}

const product4: Product = {
    id: 4,
    name: "Football",
    description: null,
    price: 25.5,
    stock: 8,
    category: "Sports",
    isActive: true,
    createdAt: "2026-12-04T10:00:00.000Z",
    updatedAt: "2026-12-04T10:00:00.000Z"
}

const product5: Product = {
    id: 5,
    name: "Notebook",
    description: "200 page ruled notebook",
    price: 4.99,
    stock: 200,
    category: "Stationery",
    isActive: false,
    createdAt: "2026-12-05T10:00:00.000Z",
    updatedAt: "2026-12-05T10:00:00.000Z"
}

const product6: Product = {
    id: 6,
    name: "Ball Pen",
    description: "Blue ink ball pen, pack of 10",
    price: 2.5,
    stock: 300,
    category: "Stationery",
    isActive: true,
    createdAt: "2026-12-06T10:00:00.000Z",
    updatedAt: "2026-12-06T10:00:00.000Z"
}

export const products: Product[] = [product1, product2, product3, product4, product5, product6]
