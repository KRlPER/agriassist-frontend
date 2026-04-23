import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import ChatWidget from "@/components/ChatWidget";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import CartPage from "./pages/CartPage";
import OrdersPage from "./pages/OrdersPage";
import ProfilePage from "./pages/ProfilePage";
import DiseaseDetectionPage from "./pages/DiseaseDetectionPage";
import EducationPage from "./pages/EducationPage";
import ChatbotPage from "./pages/ChatbotPage";
import CropRecommendationPage from "./pages/CropRecommendationPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <LanguageProvider>
          <AuthProvider>
            <CartProvider>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="/products" element={<ProductsPage />} />
                <Route
                  path="/cart"
                  element={
                    <ProtectedRoute>
                      <CartPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <OrdersPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <ProfilePage />
                    </ProtectedRoute>
                  }
                />
                {/* Farming Platform Routes - Hidden from logged in Buyers, Visible to Guests & Farmers */}
                <Route path="/disease-detection" element={<ProtectedRoute allowedRoles={["farmer"]} allowGuest><DiseaseDetectionPage /></ProtectedRoute>} />
                <Route path="/education" element={<ProtectedRoute allowedRoles={["farmer"]} allowGuest><EducationPage /></ProtectedRoute>} />
                <Route path="/chatbot" element={<ProtectedRoute allowedRoles={["farmer"]} allowGuest><ChatbotPage /></ProtectedRoute>} />
                <Route path="/crop-recommendation" element={<ProtectedRoute allowedRoles={["farmer"]} allowGuest><CropRecommendationPage /></ProtectedRoute>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              {/* Global Chat Widget */}
              <ChatWidget />
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
