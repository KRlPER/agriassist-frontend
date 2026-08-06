import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { productsAPI, ordersAPI } from "@/services/api";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Package, Plus, ShoppingCart, ClipboardList, Loader2, User, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface Order {
  id: string;
  totalAmount?: number;
  total?: number;
  status?: string;
  createdAt?: string;
}

const DashboardPage = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <MainLayout>
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl mb-1">
            Welcome, {user.name}
          </h1>
          <p className="text-muted-foreground capitalize">{user.role} Dashboard</p>
        </div>

        {user.role === "farmer" ? <FarmerDashboard /> : <BuyerDashboard />}
      </div>
    </MainLayout>
  );
};

const FarmerDashboard = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", quantity: "", description: "", image: "" });
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const res = await productsAPI.getMy();
      setProducts(res.data.products || res.data || []);
    } catch {
      toast.error("Failed to load your products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price || !form.quantity) {
      toast.error("Please fill required fields");
      return;
    }
    setSubmitting(true);
    try {
      await productsAPI.create({
        name: form.name,
        price: Number(form.price),
        quantity: Number(form.quantity),
        description: form.description,
        image: form.image,
      });
      toast.success("Product added!");
      setForm({ name: "", price: "", quantity: "", description: "", image: "" });
      setShowAdd(false);
      fetchProducts();
    } catch {
      toast.error("Failed to add product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (productId: string) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    
    setDeletingId(productId);
    try {
      await productsAPI.delete(productId);
      toast.success("Product deleted successfully!");
      fetchProducts();
    } catch {
      toast.error("Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-primary/10 p-3">
              <Package className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">My Products</p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setShowAdd(true)}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="rounded-full bg-accent/20 p-3">
              <Plus className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quick Action</p>
              <p className="text-lg font-semibold">Add Product</p>
            </div>
          </CardContent>
        </Card>
        <Link to="/profile">
          <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-full bg-secondary p-3">
                <User className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account</p>
                <p className="text-lg font-semibold">My Profile</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {showAdd && (
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="font-serif">Add New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAdd} className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Product Name *</Label>
                <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Price (₹) *</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Quantity *</Label>
                <Input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="sm:col-span-2 flex gap-2">
                <Button type="submit" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                  Add Product
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-serif">My Products</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : products.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No products yet. Add your first product!</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div key={p.id} className="flex flex-col gap-3 p-3 rounded-lg border bg-muted/30 hover:shadow-md transition-shadow">
                  <div className="flex gap-3">
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="h-16 w-16 rounded-md object-cover" />
                    ) : (
                      <div className="h-16 w-16 rounded-md bg-muted flex items-center justify-center">
                        <Package className="h-6 w-6 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{p.name}</p>
                      <p className="text-sm text-primary font-medium">₹{p.price}</p>
                      <p className="text-xs text-muted-foreground">Qty: {p.quantity}</p>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(p.id)}
                    disabled={deletingId === p.id}
                    className="w-full gap-2"
                  >
                    {deletingId === p.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Deleting...
                      </>
                    ) : (
                      <>
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </>
                    )}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

const BuyerDashboard = () => {
  const { count, total } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await ordersAPI.getAll();
        setOrders(res.data.orders || res.data || []);
      } catch {
        // no orders yet
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Link to="/cart">
          <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-full bg-primary/10 p-3">
                <ShoppingCart className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cart</p>
                <p className="text-2xl font-bold">{count} items</p>
                <p className="text-sm text-primary">₹{total.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/orders">
          <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-full bg-accent/20 p-3">
                <ClipboardList className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Orders</p>
                <p className="text-2xl font-bold">{orders.length}</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/profile">
          <Card className="cursor-pointer hover:shadow-md transition-shadow h-full">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="rounded-full bg-secondary p-3">
                <User className="h-6 w-6 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Account</p>
                <p className="text-lg font-semibold">My Profile</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Recent Orders</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : orders.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No orders yet. Start shopping!</p>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((o) => (
                <div key={o.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                  <div>
                    <p className="font-medium text-sm">Order #{o.id.slice(0, 8)}</p>
                    <p className="text-xs text-muted-foreground">
                      {o.createdAt ? new Date(o.createdAt).toLocaleDateString() : ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary">₹{o.totalAmount || o.total || 0}</p>
                    <p className="text-xs capitalize text-muted-foreground">{o.status || "completed"}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
