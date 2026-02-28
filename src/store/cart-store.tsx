
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, MenuItem, Coupon, Order } from '@/types/food';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem, modifications?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  coupon: Coupon | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  subtotal: number;
  discountAmount: number;
  total: number;
  placeOrder: (method: 'delivery' | 'pickup', address?: string) => Order;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const VALID_COUPONS: Coupon[] = [
  { code: 'FLAVOR20', discountPercentage: 20, description: '20% Off Your Entire Order' },
  { code: 'WELCOME10', discountPercentage: 10, description: 'Welcome Discount: 10% Off' },
  { code: 'FRESH5', discountPercentage: 5, description: 'Stay Fresh: 5% Off' }
];

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);

  const addToCart = (item: MenuItem, modifications?: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, modifications }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(i => i.id === itemId ? { ...i, quantity } : i));
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const applyCoupon = (code: string): boolean => {
    const found = VALID_COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
    if (found) {
      setCoupon(found);
      return true;
    }
    return false;
  };

  const removeCoupon = () => setCoupon(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountAmount = coupon ? (subtotal * coupon.discountPercentage) / 100 : 0;
  const total = subtotal - discountAmount;

  const placeOrder = (method: 'delivery' | 'pickup', address?: string): Order => {
    const order: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      items: [...cart],
      total,
      discount: discountAmount,
      status: 'processing',
      deliveryMethod: method,
      address,
      createdAt: new Date(),
    };
    // In a real app, save to DB here
    clearCart();
    return order;
  };

  return (
    <CartContext.Provider value={{
      cart, addToCart, removeFromCart, updateQuantity, clearCart,
      coupon, applyCoupon, removeCoupon,
      subtotal, discountAmount, total, placeOrder
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
