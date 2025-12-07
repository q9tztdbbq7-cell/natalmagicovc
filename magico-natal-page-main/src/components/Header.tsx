import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, Gift } from "lucide-react";

export const Header = () => {
  const { items, totalItems, totalPrice, discount, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate("/checkout");
  };

  const getPromotionMessage = () => {
    if (totalItems >= 5) return "🎉 Você ganhou 20% de desconto!";
    if (totalItems >= 3) return "🎁 Você ganhou 15% de desconto!";
    if (totalItems >= 2) return "✨ Você ganhou 10% de desconto!";
    return null;
  };

  const getNextPromotionMessage = () => {
    if (totalItems >= 5) return null;
    if (totalItems >= 3) return "Adicione mais 2 itens e ganhe 20% OFF!";
    if (totalItems >= 2) return "Adicione mais 1 item e ganhe 15% OFF!";
    if (totalItems >= 1) return "Adicione mais 1 item e ganhe 10% OFF!";
    return "Adicione 2 itens e ganhe 10% OFF!";
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="font-playfair text-2xl font-bold text-primary">
            Natal Encantado
          </h1>
          <span className="text-2xl">🎄</span>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button 
              variant="outline" 
              size="lg"
              className="relative hover:bg-primary/10 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Carrinho</span>
              {totalItems > 0 && (
                <Badge className="ml-2 bg-primary text-primary-foreground rounded-full px-2">
                  {totalItems}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="font-playfair text-2xl">Seu Carrinho Natalino 🎄</SheetTitle>
              <SheetDescription>
                {items.length === 0 
                  ? "Seu carrinho está vazio. Adicione produtos mágicos!" 
                  : `${totalItems} ${totalItems === 1 ? 'item' : 'itens'} no carrinho`}
              </SheetDescription>
            </SheetHeader>

            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ShoppingCart className="w-20 h-20 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Comece a adicionar produtos ao seu carrinho!</p>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {/* Promoção ativa */}
                {getPromotionMessage() && (
                  <div className="bg-accent/20 border border-accent rounded-lg p-4 text-center">
                    <Gift className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <p className="font-bold text-accent">{getPromotionMessage()}</p>
                  </div>
                )}

                {/* Próxima promoção */}
                {getNextPromotionMessage() && (
                  <div className="bg-primary/10 border border-primary rounded-lg p-3 text-center">
                    <p className="text-sm text-primary font-semibold">{getNextPromotionMessage()}</p>
                  </div>
                )}

                {/* Itens do carrinho */}
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b border-border pb-4">
                      <img 
                        src={item.image} 
                        alt={item.title}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                        <p className="text-primary font-bold">R$ {item.price.toFixed(2)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 w-8 p-0"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="ml-auto text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => removeFromCart(item.id)}
                            title="Remover do carrinho"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resumo */}
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>R$ {(totalPrice + discount).toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-accent font-semibold">Desconto</span>
                      <span className="text-accent font-bold">-R$ {discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                    <span>Total</span>
                    <span className="text-primary">R$ {totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <Button 
                  className="w-full py-6 text-lg font-bold glow-gold"
                  onClick={handleCheckout}
                >
                  Finalizar Compra 🎁
                </Button>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
