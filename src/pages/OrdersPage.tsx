import { useEffect, useState } from "react";
import { ordersAPI } from "@/services/api";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, ClipboardList } from "lucide-react";
import { toast } from "sonner";

interface Order {
  id: string;
  totalAmount?: number;
  total?: number;
  status?: string;
  createdAt?: string;
  items?: Array<{ name: string; quantity: number; price: number }>;
}

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await ordersAPI.getAll();
        setOrders(res.data.orders || res.data || []);
      } catch {
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <MainLayout>
      <div className="container py-8 max-w-3xl">
        <h1 className="font-serif text-3xl mb-6">Order History</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : orders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <ClipboardList className="h-12 w-12 mb-4" />
              <p className="text-lg font-medium">No orders yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order.id} className="animate-fade-in">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                          year: "numeric", month: "long", day: "numeric"
                        }) : ""}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary">₹{order.totalAmount || order.total || 0}</p>
                      <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-success/10 text-success capitalize">
                        {order.status || "completed"}
                      </span>
                    </div>
                  </div>
                  {order.items && order.items.length > 0 && (
                    <div className="border-t pt-3 mt-3 space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{item.name} × {item.quantity}</span>
                          <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default OrdersPage;
