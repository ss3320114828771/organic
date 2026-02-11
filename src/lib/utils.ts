import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Advanced Tailwind Class Merger
 * Combines multiple classes and resolves Tailwind conflicts 
 * (Essential for the "stunning" dynamic animations we used)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Currency Formatter
 * Ensures all prices across the Cart and Product pages 
 * look elegant and consistent.
 */
export function formatPrice(
  price: number | string,
  options: {
    currency?: "USD" | "PKR" | "GBP" | "EUR";
    notation?: Intl.NumberFormatOptions["notation"];
  } = {}
) {
  const { currency = "USD", notation = "standard" } = options;

  const numericPrice = typeof price === "string" ? parseFloat(price) : price;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    notation,
    maximumFractionDigits: 2,
  }).format(numericPrice);
}

/**
 * Animation Delay Generator
 * Helps in creating that "staggered" 3D entrance effect 
 * for the Product Grid.
 */
export function getStaggerDelay(index: number) {
  const delays = [
    "delay-[100ms]",
    "delay-[200ms]",
    "delay-[300ms]",
    "delay-[400ms]",
    "delay-[500ms]",
  ];
  return delays[index % delays.length];
}

/**
 * Cart Math Helper
 * Calculates totals for the Cart Page summary sidebar
 */
export function calculateCartTotals(items: { price: number; qty: number }[]) {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.05; // 5% Organic Tax
  const shipping = subtotal > 100 ? 0 : 10; // Free shipping over $100
  const total = subtotal + tax + shipping;

  return { subtotal, tax, shipping, total };
}