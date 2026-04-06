import { 
  ShoppingBag, 
  Wallet, 
  Truck, 
  Star 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface BuyerStatsData {
  totalSpent: number;
  orderCount: number;
  activeOrders: number;
  contributionRating?: number;
}

const BuyerStats = ({ stats }: { stats: BuyerStatsData }) => {
  const cards = [
    {
      title: "Total Spent",
      value: `₦${stats.totalSpent.toLocaleString()}`,
      description: "Total agricultural investment",
      icon: Wallet,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      title: "Total Orders",
      value: stats.orderCount,
      description: "Produce orders placed",
      icon: ShoppingBag,
      color: "text-secondary-foreground",
      bg: "bg-secondary",
    },
    {
      title: "Active Orders",
      value: stats.activeOrders,
      description: "Currently in progress",
      icon: Truck,
      color: "text-accent-foreground",
      bg: "bg-accent/20",
    },
    {
      title: "Buyer Rating",
      value: `${stats.contributionRating || 4.9}/5`,
      description: "Reliability score",
      icon: Star,
      color: "text-yellow-600",
      bg: "bg-yellow-500/10",
    },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.title} className="border-border bg-card shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              {card.title}
            </CardTitle>
            <div className={`p-2 rounded-xl ${card.bg}`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-heading font-bold text-foreground">
              {card.value}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default BuyerStats;
