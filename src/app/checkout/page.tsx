
"use client";

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { CartProvider, useCart } from '@/store/cart-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { MapPin, ShoppingBag, CreditCard, Tag, ArrowLeft, Truck, Store, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const CheckoutForm = () => {
  const { cart, total, subtotal, discountAmount, coupon, applyCoupon, placeOrder } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [isPlacing, setIsPlacing] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (applyCoupon(couponCode)) {
      toast({
        title: "Coupon Applied!",
        description: `Successfully applied code: ${couponCode}`,
        variant: "default",
      });
      setCouponCode('');
    } else {
      toast({
        title: "Invalid Coupon",
        description: "Please check the code and try again.",
        variant: "destructive",
      });
    }
  };

  const handlePlaceOrder = async () => {
    if (method === 'delivery' && !address) {
      toast({
        title: "Address Required",
        description: "Please enter your delivery address.",
        variant: "destructive",
      });
      return;
    }

    setIsPlacing(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    const order = placeOrder(method, address);
    
    toast({
      title: "Order Placed!",
      description: `Your order #${order.id} is being processed.`,
    });
    
    router.push(`/orders/${order.id}`);
  };

  if (cart.length === 0 && !isPlacing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <ShoppingBag className="h-16 w-16 text-muted-foreground opacity-20" />
        <h2 className="text-2xl font-headline font-bold">Your cart is empty</h2>
        <Button asChild className="bg-primary">
          <Link href="/">Back to Menu</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Left Column: Form Details */}
      <div className="lg:col-span-8 space-y-8">
        <div className="space-y-6">
          <h2 className="text-3xl font-headline font-bold flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white text-lg">1</span>
            Order Method
          </h2>
          <Card className="border-none shadow-sm bg-white/50 backdrop-blur">
            <CardContent className="p-8">
              <RadioGroup value={method} onValueChange={(v) => setMethod(v as any)} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Label
                  htmlFor="delivery"
                  className={`flex flex-col items-center gap-4 p-8 rounded-2xl border-2 transition-all cursor-pointer ${
                    method === 'delivery' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/20'
                  }`}
                >
                  <RadioGroupItem value="delivery" id="delivery" className="sr-only" />
                  <Truck className={`h-10 w-10 ${method === 'delivery' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div className="text-center">
                    <div className="font-bold text-lg">Delivery</div>
                    <div className="text-xs text-muted-foreground">Door-to-door in 30-45m</div>
                  </div>
                  {method === 'delivery' && <CheckCircle2 className="absolute top-4 right-4 h-6 w-6 text-primary" />}
                </Label>
                <Label
                  htmlFor="pickup"
                  className={`flex flex-col items-center gap-4 p-8 rounded-2xl border-2 transition-all cursor-pointer ${
                    method === 'pickup' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/20'
                  }`}
                >
                  <RadioGroupItem value="pickup" id="pickup" className="sr-only" />
                  <Store className={`h-10 w-10 ${method === 'pickup' ? 'text-primary' : 'text-muted-foreground'}`} />
                  <div className="text-center">
                    <div className="font-bold text-lg">Pickup</div>
                    <div className="text-xs text-muted-foreground">Ready in 15-20m</div>
                  </div>
                  {method === 'pickup' && <CheckCircle2 className="absolute top-4 right-4 h-6 w-6 text-primary" />}
                </Label>
              </RadioGroup>

              {method === 'delivery' && (
                <div className="mt-8 space-y-3 animate-in fade-in slide-in-from-top-4">
                  <Label htmlFor="address" className="text-base font-bold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Delivery Address
                  </Label>
                  <Input
                    id="address"
                    placeholder="Enter your full street address, apartment #, city, zip code"
                    className="h-12 text-lg border-primary/20 focus:ring-primary/20"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-headline font-bold flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white text-lg">2</span>
            Payment Info
          </h2>
          <Card className="border-none shadow-sm bg-white/50 backdrop-blur">
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="p-6 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center text-muted-foreground bg-muted/20">
                  <CreditCard className="h-12 w-12 mb-2 opacity-30" />
                  <p className="font-medium">Secure Payment Integration</p>
                  <p className="text-xs">Mock payment will be processed automatically</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Column: Order Summary */}
      <div className="lg:col-span-4">
        <div className="sticky top-28 space-y-6">
          <Card className="border-none shadow-xl bg-white overflow-hidden">
            <CardHeader className="bg-primary/5 border-b border-primary/10">
              <CardTitle className="font-headline font-bold">Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div className="flex gap-3">
                      <span className="font-bold text-primary">{item.quantity}x</span>
                      <div>
                        <p className="font-bold">{item.name}</p>
                        {item.modifications && <p className="text-xs text-muted-foreground italic">"{item.modifications}"</p>}
                      </div>
                    </div>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-4">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Coupon Code"
                      className="pl-9 h-11 border-primary/20"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                  </div>
                  <Button type="submit" variant="secondary" className="h-11">Apply</Button>
                </form>

                {coupon && (
                  <div className="bg-accent/20 p-3 rounded-lg flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span className="font-bold text-primary">{coupon.code} Applied</span>
                    </div>
                    <span className="text-primary-foreground"></span>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-primary font-bold">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Service Fee</span>
                  <span>$2.50</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (8%)</span>
                  <span>${(total * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-2xl font-headline font-bold pt-4 border-t">
                  <span>Total</span>
                  <span>${(total + 2.50 + (total * 0.08)).toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button
                className="w-full h-14 bg-primary hover:bg-primary/90 text-lg font-bold shadow-lg shadow-primary/20 transition-all disabled:opacity-50"
                onClick={handlePlaceOrder}
                disabled={isPlacing}
              >
                {isPlacing ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Placing Order...</>
                ) : (
                  'Confirm & Pay Now'
                )}
              </Button>
            </CardFooter>
          </Card>

          <Button asChild variant="ghost" className="w-full text-muted-foreground hover:text-primary">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to menu
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default function CheckoutPage() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12">
          <div className="mb-12 space-y-2">
            <Link href="/" className="text-primary hover:underline flex items-center gap-1 mb-4 text-sm font-bold">
              <ArrowLeft className="h-4 w-4" /> Back to menu
            </Link>
            <h1 className="text-5xl font-headline font-bold">Checkout</h1>
            <p className="text-muted-foreground text-lg">Review your selection and finalize your order</p>
          </div>
          <CheckoutForm />
        </div>
      </div>
    </CartProvider>
  );
}

import { Loader2 } from 'lucide-react';
