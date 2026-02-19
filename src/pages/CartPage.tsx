import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { ordersAPI } from "@/services/api";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2, Trash2, ShoppingBag, ArrowRight, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { items, loading, fetchCart, removeFromCart, total, count } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleCheckout = async () => {
    if (!address.trim()) {
      toast.error("Please enter a delivery address");
      return;
    }
    setCheckingOut(true);
    try {
      await ordersAPI.checkout({ paymentConfirmed: true, address: address.trim() });
      toast.success("Order placed successfully!");
      await fetchCart();
      navigate("/orders");
    } catch {
      toast.error("Checkout failed");
    } finally {
      setCheckingOut(false);
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await removeFromCart(id);
      toast.success("Removed from cart");
    } catch {
      toast.error("Failed to remove item");
    }
  };

  const canCheckout = items.length > 0 && address.trim().length > 0;

  return (
    <MainLayout>
      <div className="container py-8 max-w-3xl">
        <h1 className="font-serif text-3xl mb-6">Your Cart</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <ShoppingBag className="h-12 w-12 mb-4" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <Button variant="outline" className="mt-4" onClick={() => navigate("/products")}>
                Browse Products
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <Card key={item.id} className="animate-fade-in">
                <CardContent className="flex items-center gap-4 p-4">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                  ) : (
                    <div className="h-16 w-16 rounded-md bg-muted flex items-center justify-center">
                      <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{item.name}</p>
                    <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right flex items-center gap-3">
                    <p className="font-bold text-primary">₹{(item.price * item.quantity).toFixed(2)}</p>
                    <Button variant="ghost" size="icon" onClick={() => handleRemove(item.id)} className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card>
              <CardContent className="p-6 space-y-3">
                <Label htmlFor="address" className="flex items-center gap-2 font-semibold">
                  <MapPin className="h-4 w-4" /> Delivery Address
                </Label>
                <Textarea
                  id="address"
                  placeholder="Enter your full delivery address..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="min-h-[80px]"
                />
                {!address.trim() && items.length > 0 && (
                  <p className="text-xs text-destructive">Address is required for checkout</p>
                )}
              </CardContent>
            </Card>

            <Card className="border-primary/30">
              <CardContent className="flex items-center justify-between p-6">
                <div>
                  <p className="text-sm text-muted-foreground">{count} item(s)</p>
                  <p className="text-2xl font-bold">₹{total.toFixed(2)}</p>
                </div>
                <Button size="lg" onClick={handleCheckout} disabled={!canCheckout || checkingOut} className="gap-2">
                  {checkingOut ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                  Checkout
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default CartPage;
