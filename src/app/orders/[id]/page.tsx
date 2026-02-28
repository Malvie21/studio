
"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { CartProvider } from '@/store/cart-store';
import { OrderStatus } from '@/types/food';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Clock, MapPin, ChefHat, Bike, PackageCheck, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const ORDER_STATUS_STEPS: { status: OrderStatus; label: string; icon: any; description: string }[] = [
  { status: 'processing', label: 'Processing', icon: Clock, description: 'We received your order and are confirming it.' },
  { status: 'preparing', label: 'In Preparation', icon: ChefHat, description: 'Our chef is crafting your delicious meal.' },
  { status: 'out-for-delivery', label: 'On Its Way', icon: Bike, description: 'The courier is heading to your location.' },
  { status: 'ready-for-pickup', label: 'Ready for Pickup', icon: PackageCheck, description: 'Your order is waiting for you at the counter.' },
  { status: 'delivered', label: 'Delivered', icon: CheckCircle2, description: 'Enjoy your flavor-filled meal!' },
];

export default function OrderTrackingPage() {
  const params = useParams();
  const id = params.id as string;
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>('processing');
  
  // Simulated progress
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentStatus('preparing');
    }, 5000);
    
    const timer2 = setTimeout(() => {
      setCurrentStatus('out-for-delivery');
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <CartProvider>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-12 max-w-4xl">
          <div className="mb-12 text-center space-y-4">
            <Badge variant="secondary" className="px-4 py-1 text-sm bg-accent/20 text-primary border-none font-bold">
              Order #{id}
            </Badge>
            <h1 className="text-5xl font-headline font-bold">Track Your Flavor</h1>
            <p className="text-muted-foreground text-lg">We're working hard to get your food to you as fast as possible.</p>
          </div>

          <Card className="border-none shadow-xl overflow-hidden mb-12">
            <CardContent className="p-0">
              <div className="bg-primary/5 p-8 border-b border-primary/10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="space-y-1 text-center md:text-left">
                  <p className="text-sm font-bold text-primary uppercase tracking-widest">Estimated Arrival</p>
                  <p className="text-4xl font-headline font-bold">25 - 35 Minutes</p>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" className="border-primary/20 text-primary font-bold">Help Center</Button>
                  <Button className="bg-primary font-bold">Live Chat</Button>
                </div>
              </div>

              <div className="p-10 space-y-12">
                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute left-[27px] top-0 bottom-0 w-1 bg-muted rounded-full" />
                  
                  <div className="space-y-10 relative">
                    {ORDER_STATUS_STEPS.map((step, idx) => {
                      // Logic to determine if step is completed, active, or upcoming
                      const statusIdx = ORDER_STATUS_STEPS.findIndex(s => s.status === currentStatus);
                      const isCompleted = idx < statusIdx;
                      const isActive = step.status === currentStatus;
                      
                      // Skip steps that don't match delivery method (if we had that info here)
                      
                      return (
                        <div key={idx} className={`flex items-start gap-8 transition-opacity duration-500 ${isActive || isCompleted ? 'opacity-100' : 'opacity-30'}`}>
                          <div className={`relative z-10 h-14 w-14 rounded-full flex items-center justify-center border-4 transition-colors duration-500 ${
                            isActive ? 'bg-primary border-accent text-white scale-110 shadow-lg shadow-primary/20' : 
                            isCompleted ? 'bg-primary/20 border-primary/20 text-primary' : 
                            'bg-muted border-muted text-muted-foreground'
                          }`}>
                            <step.icon className="h-6 w-6" />
                          </div>
                          <div className="space-y-1">
                            <h3 className={`text-xl font-bold font-headline transition-colors ${isActive ? 'text-primary' : ''}`}>
                              {step.label}
                            </h3>
                            <p className="text-muted-foreground max-w-sm">
                              {step.description}
                            </p>
                            {isActive && (
                              <div className="pt-2 animate-pulse flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                                Current Progress
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-md bg-white p-6 space-y-4">
              <h3 className="text-lg font-bold font-headline flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> Delivery Info
              </h3>
              <div className="text-sm space-y-2">
                <p className="font-bold">John Doe</p>
                <p className="text-muted-foreground leading-relaxed">
                  123 Gourmet Heights Apt 4B<br />
                  Foodie City, FC 90210
                </p>
                <p className="text-xs text-primary font-bold pt-2 cursor-pointer hover:underline">Change delivery notes</p>
              </div>
            </Card>

            <Card className="border-none shadow-md bg-white p-6 space-y-4">
              <h3 className="text-lg font-bold font-headline flex items-center gap-2">
                <Star className="h-5 w-5 text-accent" /> Flavor Rewards
              </h3>
              <div className="text-sm space-y-3">
                <p className="text-muted-foreground">You earned <span className="font-bold text-foreground">450 points</span> with this order!</p>
                <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[70%]" />
                </div>
                <p className="text-xs text-muted-foreground">Only 550 points until your next free dessert.</p>
                <Button variant="link" className="p-0 h-auto text-primary font-bold text-xs">View Rewards Dashboard</Button>
              </div>
            </Card>
          </div>

          <div className="mt-16 text-center">
            <Button asChild variant="outline" className="border-primary/20 hover:bg-primary/5 hover:text-primary rounded-full px-8 h-12">
              <Link href="/">Return to Home</Link>
            </Button>
          </div>
        </main>
      </div>
    </CartProvider>
  );
}
