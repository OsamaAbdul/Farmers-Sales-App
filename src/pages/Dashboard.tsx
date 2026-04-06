import { useAuth } from "@/contexts/AuthContext";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigate, Routes, Route } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import DashboardStats from "@/components/dashboard/DashboardStats";
import ProductManagement from "@/components/dashboard/ProductManagement";
import OrderManagement from "@/components/dashboard/OrderManagement";
import GrantApplications from "@/components/dashboard/GrantApplications";
import BuyerStats from "@/components/dashboard/BuyerStats";
import BuyerOrderHistory from "@/components/dashboard/BuyerOrderHistory";
import { useFarmerProducts } from "@/hooks/useProducts";
import { useFarmerOrders, useBuyerOrders } from "@/hooks/useOrders";

const FarmerDashboardOverview = () => {
  const { data: products } = useFarmerProducts();
  const { data: orders } = useFarmerOrders();

  const stats = {
    totalSales: orders?.reduce((acc, order) => acc + order.items.reduce((itemAcc, item: any) => itemAcc + (item.quantity * item.unit_price), 0), 0) || 0,
    orderCount: orders?.length || 0,
    productCount: products?.length || 0,
    customerCount: new Set(orders?.map(o => o.buyer_id)).size || 0,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Farmer Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your farm's performance and inventory.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            className="rounded-full shadow-lg shadow-primary/20 gap-2"
            onClick={() => window.location.href = "/dashboard/products"}
          >
            <Plus className="w-4 h-4" /> List New Product
          </Button>
        </div>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-xl font-heading font-bold text-foreground">Recent Orders</h3>
          <OrderManagement />
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-heading font-bold text-foreground">Top Listings</h3>
          <ProductManagement />
        </div>
      </div>
    </div>
  );
};

const BuyerDashboardOverview = () => {
  const { data: orders } = useBuyerOrders();

  const stats = {
    totalSpent: orders?.reduce((acc, order) => acc + order.total_amount, 0) || 0,
    orderCount: orders?.length || 0,
    activeOrders: orders?.filter(o => ["pending", "processing", "shipped"].includes(o.status)).length || 0,
    contributionRating: 4.9,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-heading font-bold text-foreground">Buyer Dashboard</h1>
        <p className="text-muted-foreground mt-1">Track your farm-fresh purchases and orders.</p>
      </div>

      <BuyerStats stats={stats} />

      <div className="space-y-4">
        <h3 className="text-xl font-heading font-bold text-foreground">Recent Purchases</h3>
        <BuyerOrderHistory />
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user, userRole, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <DashboardLayout>
      <Routes>
        {userRole === "farmer" ? (
          <>
            <Route index element={<FarmerDashboardOverview />} />
            <Route path="products" element={<ProductManagement />} />
            <Route path="orders" element={<OrderManagement />} />
            <Route path="grant-applications" element={<GrantApplications />} />
          </>
        ) : (
          <>
            <Route index element={<BuyerDashboardOverview />} />
            <Route path="my-orders" element={<BuyerOrderHistory />} />
            <Route path="marketplace" element={<Navigate to="/marketplace" />} />
          </>
        )}
        <Route path="settings" element={<div className="p-8 text-center text-muted-foreground">Settings Coming Soon</div>} />
      </Routes>
    </DashboardLayout>
  );
};

export default Dashboard;
