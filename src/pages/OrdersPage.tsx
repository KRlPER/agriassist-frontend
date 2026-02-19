import { useEffect, useState } from "react";
import { ordersAPI } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, ClipboardList, MapPin } from "lucide-react";
import { toast } from "sonner";

interface Order {
  id: string;
  totalAmount?: number;
  total?: number;
  status?: string;
  address?: string;
  createdAt?: string;
  items?: Array<{ name: string; quantity: number; price: number }>;
}

const STATUS_COLORS: Record<string, string> = {
  PLACED: "bg-blue-100 text-blue-800 border-blue-200",
  SHIPPED: "bg-orange-100 text-orange-800 border-orange-200",
  DELIVERED: "bg-green-100 text-green-800 border-green-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
};

const OrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const { user } = useAuth();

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

  const handleStatusUpdate = async (orderId: string, status: string) => {
    setUpdatingId(orderId);
    try {
      await ordersAPI.updateStatus(orderId, status);
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status } : o))
      );
      toast.success(`Order status updated to ${status}`);
    } catch {
      toast.error("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const upper = status.toUpperCase();
    const colorClass = STATUS_COLORS[upper] || "bg-muted text-muted-foreground";
    return (
      <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border ${colorClass}`}>
        {upper}
      </span>
    );
  };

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
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : ""}
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-xl font-bold text-primary">
                        ₹{order.totalAmount || order.total || 0}
                      </p>
                      {getStatusBadge(order.status || "PLACED")}
                    </div>
                  </div>

                  {order.address && (
                    <div className="flex items-start gap-2 text-sm text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>{order.address}</span>
                    </div>
                  )}

                  {order.items && order.items.length > 0 && (
                    <div className="border-t pt-3 mt-3 space-y-1">
                      {order.items.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">
                            {item.name} × {item.quantity}
                          </span>
                          <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {user?.role === "admin" && (
                    <div className="border-t pt-3 mt-3 flex items-center gap-3">
                      <span className="text-sm font-medium">Update Status:</span>
                      <Select
                        defaultValue={order.status?.toUpperCase() || "PLACED"}
                        onValueChange={(val) => handleStatusUpdate(order.id, val)}
                        disabled={updatingId === order.id}
                      >
                        <SelectTrigger className="w-[160px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PLACED">Placed</SelectItem>
                          <SelectItem value="SHIPPED">Shipped</SelectItem>
                          <SelectItem value="DELIVERED">Delivered</SelectItem>
                          <SelectItem value="CANCELLED">Cancelled</SelectItem>
                        </SelectContent>
                      </Select>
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
