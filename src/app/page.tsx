
"use client";

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { CartProvider } from '@/store/cart-store';
import { MENU_ITEMS, CATEGORIES } from '@/lib/menu-data';
import { MenuCard } from '@/components/menu/MenuCard';
import { Recommendations } from '@/components/ai/Recommendations';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ArrowRight, Star, Clock, Flame, UtensilsCrossed } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function FlavorFetchApp() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
            <Image
              src="https://picsum.photos/seed/flavor-hero/1920/1080"
              alt="Delicious food hero"
              fill
              priority
              className="object-cover brightness-[0.4]"
            />
            <div className="container mx-auto px-4 relative z-10 text-white">
              <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <Badge className="bg-accent text-accent-foreground border-none px-4 py-1 text-sm font-bold uppercase tracking-wider">
                  Satisfy Your Cravings
                </Badge>
                <h1 className="text-6xl md:text-7xl font-headline font-bold leading-tight">
                  The Best Local Food, <span className="text-primary italic">Flavor-First.</span>
                </h1>
                <p className="text-xl text-white/80 max-w-lg font-light leading-relaxed">
                  Discover top-rated dishes from the finest local kitchens. Ready for pickup or delivered hot to your door in minutes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button className="h-14 px-8 bg-primary hover:bg-primary/90 text-lg font-bold group">
                    Explore Menu
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button variant="outline" className="h-14 px-8 border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 text-lg font-bold">
                    View Offers
                  </Button>
                </div>
                
                <div className="flex items-center gap-8 pt-8">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold font-headline">25k+</span>
                    <span className="text-sm text-white/60">Happy Customers</span>
                  </div>
                  <div className="h-10 w-px bg-white/20" />
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold font-headline">4.9</span>
                    <span className="text-sm text-white/60 flex items-center gap-1">
                      <Star className="h-3 w-3 fill-accent text-accent" /> Avg. Rating
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Recommendations */}
          <div className="container mx-auto px-4 -mt-20 relative z-20">
            <Recommendations />
          </div>

          {/* Main Menu Section */}
          <section className="container mx-auto px-4 py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs">
                  <Flame className="h-4 w-4" /> Freshly Made
                </div>
                <h2 className="text-4xl font-headline font-bold">Explore Our Menu</h2>
                <p className="text-muted-foreground max-w-md">From artisan burgers to fresh sushi, we have everything you're craving today.</p>
              </div>
              
              <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> 25-40 min delivery</span>
                <div className="h-4 w-px bg-border" />
                <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-primary" /> 4.8 Top Rated</span>
              </div>
            </div>

            <Tabs defaultValue="All" className="w-full">
              <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-sm py-4 -mx-4 px-4 overflow-x-auto">
                <TabsList className="bg-white p-1 h-auto flex-wrap justify-start gap-1 border shadow-sm">
                  {CATEGORIES.map(category => (
                    <TabsTrigger 
                      key={category} 
                      value={category}
                      className="rounded-lg px-6 py-2.5 font-bold data-[state=active]:bg-primary data-[state=active]:text-white transition-all"
                    >
                      {category}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {CATEGORIES.map(category => (
                <TabsContent key={category} value={category} className="mt-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-in fade-in duration-500">
                    {MENU_ITEMS
                      .filter(item => category === 'All' || item.category === category)
                      .map(item => (
                        <MenuCard key={item.id} item={item} />
                      ))
                    }
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </section>
        </main>

        <footer className="bg-foreground text-background py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <div className="bg-primary p-2 rounded-xl">
                    <UtensilsCrossed className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <span className="text-2xl font-headline font-bold text-white tracking-tight">FlavorFetch</span>
                </div>
                <p className="text-white/60 leading-relaxed">
                  FlavorFetch is dedicated to bringing you the best gourmet food experiences in your city. Fresh, fast, and full of flavor.
                </p>
              </div>
              
              <div>
                <h4 className="font-headline font-bold text-lg mb-6 text-white">Quick Links</h4>
                <ul className="space-y-4 text-white/60">
                  <li><Link href="/" className="hover:text-primary transition-colors">Menu</Link></li>
                  <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                  <li><Link href="/orders/track" className="hover:text-primary transition-colors">Track Order</Link></li>
                  <li><Link href="/rewards" className="hover:text-primary transition-colors">Flavor Rewards</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-headline font-bold text-lg mb-6 text-white">Contact</h4>
                <ul className="space-y-4 text-white/60">
                  <li>Support: hello@flavorfetch.com</li>
                  <li>Phone: +1 (555) 123-4567</li>
                  <li>Main Office: 123 Gourmet St, Foodie City</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-headline font-bold text-lg mb-6 text-white">Join the Newsletter</h4>
                <p className="text-sm text-white/60 mb-4">Get 10% off your first order!</p>
                <div className="flex gap-2">
                  <Input placeholder="your@email.com" className="bg-white/10 border-white/20 text-white placeholder:text-white/40" />
                  <Button className="bg-primary hover:bg-primary/90">Join</Button>
                </div>
              </div>
            </div>
            
            <Separator className="my-12 bg-white/10" />
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40">
              <p>© 2024 FlavorFetch. All rights reserved.</p>
              <div className="flex gap-8">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
