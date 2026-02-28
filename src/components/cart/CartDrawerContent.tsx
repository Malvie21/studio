
"use client";

import React from 'react';
import { useCart } from '@/store/cart-store';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { SheetClose } from '@/components/ui/sheet';

export const CartDrawerContent = () => {
  const { cart, updateQuantity, removeFromCart, subtotal, discountAmount, total, coupon } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
        <div className="bg-muted p-6 rounded-full">
          <ShoppingBag className="h-12 w-12 text-muted-foreground opacity-20" />
        </div>
        <h3 className="text-xl font-headline font-bold">Your cart is empty</h3>
        <p className="text-muted-foreground">Hungry? Browse our menu and add some delicious items!</p>
        <SheetClose asChild>
          <Button className="mt-4 bg-primary">Browse Menu</Button>
        </SheetClose>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-headline font-bold">My Order</h2>
      </div>

      <ScrollArea className="flex-1 px-6">
        <div className="py-4 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="relative h-20 w-20 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex justify-between font-bold">
                  <h4 className="text-base line-clamp-1">{item.name}</h4>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                {item.modifications && (
                  <p className="text-xs text-muted-foreground italic line-clamp-1">
                    "{item.modifications}"
                  </p>
                )}
                <div className="flex items-center gap-3 pt-2">
                  <div className="flex items-center border rounded-md px-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-6 bg-muted/30 space-y-4 border-t">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-primary font-medium">
              <span>Discount ({coupon?.code})</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}
          <Separator className="my-2" />
          <div className="flex justify-between text-lg font-bold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <SheetClose asChild>
          <Button asChild className="w-full h-12 bg-primary hover:bg-primary/90 text-lg group">
            <Link href="/checkout">
              Checkout
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </SheetClose>
      </div>
    </div>
  );
};

import { ShoppingBag } from 'lucide-react';
