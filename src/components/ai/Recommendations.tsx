
"use client";

import React, { useEffect, useState } from 'react';
import { personalizedFoodRecommendations, PersonalizedFoodRecommendationsOutput } from '@/ai/flows/personalized-food-recommendations-flow';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MENU_ITEMS } from '@/lib/menu-data';
import { useCart } from '@/store/cart-store';
import { useToast } from '@/hooks/use-toast';

export const Recommendations = () => {
  const [recommendations, setRecommendations] = useState<PersonalizedFoodRecommendationsOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const result = await personalizedFoodRecommendations({
          pastOrderItems: ['Burger', 'Pizza'], // In a real app, get from user profile
          popularItems: MENU_ITEMS.slice(0, 3).map(i => i.name),
          preferences: ['Spicy', 'Comfort food']
        });
        setRecommendations(result);
      } catch (error) {
        console.error("AI recommendations failed", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
        <span className="ml-3 font-medium text-muted-foreground">Curating your menu...</span>
      </div>
    );
  }

  if (!recommendations || recommendations.recommendations.length === 0) return null;

  return (
    <section className="py-12 px-4 bg-accent/20 rounded-3xl mb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Sparkles className="h-32 w-32 text-primary" />
      </div>
      
      <div className="container mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-primary p-2 rounded-lg">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <h2 className="text-3xl font-headline font-bold">Personalized Picks</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendations.recommendations.map((rec, idx) => {
            // Find actual menu item if it exists, otherwise use a placeholder fallback
            const actualItem = MENU_ITEMS.find(m => m.name.toLowerCase().includes(rec.name.toLowerCase()));
            
            return (
              <Card key={idx} className="bg-white/80 backdrop-blur border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{rec.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>
                  {actualItem ? (
                    <Button 
                      variant="outline" 
                      className="w-full border-primary/20 hover:bg-primary/5 hover:text-primary group"
                      onClick={() => {
                        addToCart(actualItem);
                        toast({
                          title: "Added to cart",
                          description: `${actualItem.name} has been added to your order.`,
                        });
                      }}
                    >
                      <Plus className="mr-2 h-4 w-4" /> Add to Order
                    </Button>
                  ) : (
                    <div className="text-xs text-muted-foreground font-medium pt-2 italic">
                      Coming soon to our menu!
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
