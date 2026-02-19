import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { usersAPI } from "@/services/api";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, User } from "lucide-react";
import { toast } from "sonner";

const ProfilePage = () => {
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    phone: "",
    address: "",
    pincode: "",
    profileImage: "",
    about: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await usersAPI.getMe();
        const data = res.data.user || res.data;
        setForm({
          phone: data.phone || "",
          address: data.address || "",
          pincode: data.pincode || "",
          profileImage: data.profileImage || data.profile_image || "",
          about: data.about || "",
        });
      } catch {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (form.phone && !/^\d{10}$/.test(form.phone)) {
      errs.phone = "Phone must be exactly 10 digits";
    }
    if (form.pincode && !/^\d{6}$/.test(form.pincode)) {
      errs.pincode = "Pincode must be exactly 6 digits";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      await usersAPI.updateMe(form);
      await refreshUser();
      toast.success("Profile updated!");
    } catch {
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container py-8 max-w-2xl">
        <h1 className="font-serif text-3xl mb-6">My Profile</h1>

        <Card className="animate-fade-in">
          <CardHeader>
            <div className="flex items-center gap-4">
              {form.profileImage ? (
                <img src={form.profileImage} alt="Profile" className="h-16 w-16 rounded-full object-cover border-2 border-primary/20" />
              ) : (
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-8 w-8 text-primary" />
                </div>
              )}
              <div>
                <CardTitle className="font-serif">{user?.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary capitalize">
                  {user?.role}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input value={user?.name || ""} disabled className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={user?.email || ""} disabled className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    maxLength={10}
                  />
                  {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
                </div>
                <div className="space-y-2">
                  <Label>Pincode</Label>
                  <Input
                    value={form.pincode}
                    onChange={(e) => updateField("pincode", e.target.value)}
                    placeholder="400001"
                    maxLength={6}
                  />
                  {errors.pincode && <p className="text-xs text-destructive">{errors.pincode}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Input value={form.address} onChange={(e) => updateField("address", e.target.value)} placeholder="Your full address" />
              </div>
              <div className="space-y-2">
                <Label>Profile Image URL</Label>
                <Input value={form.profileImage} onChange={(e) => updateField("profileImage", e.target.value)} placeholder="https://..." />
                {form.profileImage && (
                  <div className="mt-2">
                    <img
                      src={form.profileImage}
                      alt="Preview"
                      className="h-24 w-24 rounded-lg object-cover border border-border"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <Label>About</Label>
                <Textarea value={form.about} onChange={(e) => updateField("about", e.target.value)} placeholder="Tell us about yourself..." rows={3} />
              </div>
              <Button type="submit" disabled={saving} className="gap-2">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ProfilePage;
