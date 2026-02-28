
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { MenuItem } from '@/types/food';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Info } from 'lucide-react';
import { useCart } from '@/store/cart-store';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [modifications, setModifications] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleAddToCart = () => {
    addToCart(item, modifications);
    setModifications('');
    setIsOpen(false);
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your order.`,
    });
  };

  return (
    <Card className="overflow-hidden group border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          data-ai-hint={item.imageHint}
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-full px-3 py-1 font-bold text-primary shadow-sm">
          ${item.price.toFixed(2)}
        </div>
      </div>
      <CardContent className="p-5 space-y-2">
        <h3 className="text-xl font-headline font-bold text-foreground line-clamp-1">{item.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 min-h-[2.5rem]">
          {item.description}
        </p>
      </CardContent>
      <CardFooter className="p-5 pt-0 flex gap-2">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="flex-1 rounded-lg border-primary/20 hover:bg-primary/5 hover:text-primary">
              <Plus className="mr-2 h-4 w-4" /> Add
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-headline">{item.name}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-6 py-4">
              <div className="relative h-48 w-full rounded-xl overflow-hidden bg-muted">
                <Image src={item.imageUrl} alt={item.name} fill className="object-cover" />
              </div>
              <div className="space-y-2">
                <p className="text-muted-foreground">{item.description}</p>
                <div className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="modifications" className="text-sm font-bold flex items-center gap-2">
                  <Info className="h-4 w-4 text-primary" />
                  Special Instructions (Optional)
                </Label>
                <Textarea
                  id="modifications"
                  placeholder="e.g. Extra sauce, no onions, well-done..."
                  value={modifications}
                  onChange={(e) => setModifications(e.target.value)}
                  className="resize-none"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddToCart} className="w-full bg-primary h-12 text-lg">
                Add to Cart
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
};
