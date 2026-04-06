import { 
  Calendar, 
  Award, 
  Building2, 
  BadgeCheck, 
  ArrowRight 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import type { GrantData } from "@/hooks/useGrants";

const GrantCard = ({ 
  grant, 
  onApply 
}: { 
  grant: GrantData; 
  onApply: (grant: GrantData) => void;
}) => {
  const isExpired = new Date(grant.deadline) < new Date();

  return (
    <Card className="flex flex-col h-full border-border bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none">
            {grant.category}
          </Badge>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            {format(new Date(grant.deadline), "MMM d, yyyy")}
          </div>
        </div>
        <CardTitle className="text-xl font-heading font-bold text-foreground leading-tight">
          {grant.title}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <Building2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Provider</p>
            <p className="text-sm font-bold text-foreground truncate">{grant.provider}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Award className="w-5 h-5" />
            <span className="text-2xl font-heading">₦{grant.amount.toLocaleString()}</span>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {grant.description}
          </p>
        </div>

        <div className="pt-2">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
            <BadgeCheck className="w-3.5 h-3.5 text-primary" /> Eligibility
          </p>
          <p className="text-sm text-foreground">{grant.eligibility}</p>
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-border">
        <Button 
          className="w-full gap-2 rounded-full font-bold shadow-sm"
          disabled={isExpired}
          onClick={() => onApply(grant)}
        >
          {isExpired ? "Expired" : "Apply Now"}
          {!isExpired && <ArrowRight className="w-4 h-4" />}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default GrantCard;
