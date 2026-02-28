
"use client";

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, UtensilsCrossed, Menu as MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/store/cart-store';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CartDrawerContent } from '@/components/cart/CartDrawerContent';

export const Header = () => {
  const { cart } = useCart();
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-xl transition-transform group-hover:rotate-12">
              <UtensilsCrossed className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-headline font-bold text-primary tracking-tight">FlavorFetch</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Menu</Link>
          <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
          <Link href="/orders/track" className="hover:text-primary transition-colors">Track Order</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="relative h-10 w-10 border-primary/20 hover:bg-primary/5">
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 animate-in zoom-in bg-secondary text-secondary-foreground border-none">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md p-0">
              <CartDrawerContent />
            </SheetContent>
          </Sheet>
          
          <Button className="hidden sm:inline-flex bg-primary hover:bg-primary/90">
            Sign In
          </Button>
        </div>
      </div>
    </header>
  );
};
