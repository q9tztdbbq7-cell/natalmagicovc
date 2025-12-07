import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  description: string;
  price: string;
  originalPrice?: string;
  badge?: string;
}

export const ProductCard = ({ 
  id,
  image, 
  title, 
  description, 
  price, 
  originalPrice,
  badge 
}: ProductCardProps) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  
  const priceNumber = parseFloat(price.replace("R$ ", "").replace(".", "").replace(",", "."));
  const originalPriceNumber = originalPrice 
    ? parseFloat(originalPrice.replace("R$ ", "").replace(".", "").replace(",", "."))
    : undefined;

  const product = {
    id,
    image,
    title,
    description,
    price: priceNumber,
    originalPrice: originalPriceNumber,
    badge,
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <Card className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={image} 
          alt={title}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />
        {badge && (
          <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground glow-gold">
            {badge}
          </Badge>
        )}
      </div>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-1 text-accent">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-current" />
          ))}
        </div>
        <h3 className="font-playfair text-2xl font-bold text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-primary">{price}</span>
          {originalPrice && (
            <span className="text-lg text-muted-foreground line-through">{originalPrice}</span>
          )}
        </div>
        <div className="space-y-2">
          <Button 
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-lg py-6 glow-gold"
            onClick={handleBuyNow}
          >
            Quero o Meu Agora! 🎁
          </Button>
          <Button 
            variant="outline"
            className="w-full"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Adicionar ao Carrinho
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
