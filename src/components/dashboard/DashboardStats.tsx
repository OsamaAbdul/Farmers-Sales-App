import { 
  TrendingUp, 
  ShoppingBag, 
  Package, 
  Users 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const StatCard = ({ title, value, icon: Icon, description, trend }: { 
  title: string; 
  value: string; 
  icon: any; 
  description?: string;
  trend?: { value: string; up: boolean };
}) => (
  <Card className="border-border bg-card hover:border-primary/20 transition-all duration-300">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
        <Icon className="w-5 h-5" />
      </div>
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold font-heading text-foreground">{value}</div>
      {(description || trend) && (
        <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
          {trend && (
            <span className={trend.up ? "text-primary" : "text-destructive"}>
              {trend.value}
            </span>
          )}
          {description}
        </p>
      )}
    </CardContent>
  </Card>
);

const DashboardStats = ({ stats }: { stats: {
  totalSales: number;
  orderCount: number;
  productCount: number;
  customerCount: number;
} }) => {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Revenue"
        value={`₦${stats.totalSales.toLocaleString()}`}
        icon={TrendingUp}
        trend={{ value: "+12.5%", up: true }}
        description="from last month"
      />
      <StatCard
        title="Active Orders"
        value={stats.orderCount.toString()}
        icon={ShoppingBag}
        description="Current pending orders"
      />
      <StatCard
        title="My Products"
        value={stats.productCount.toString()}
        icon={Package}
        description="Active listings"
      />
      <StatCard
        title="Customers"
        value={stats.customerCount.toString()}
        icon={Users}
        description="Unique buyers"
      />
    </div>
  );
};

export default DashboardStats;
