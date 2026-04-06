import { useState } from "react";
import { 
  Building2, 
  Calendar, 
  Search, 
  FileText, 
  AlertCircle 
} from "lucide-react";
import { useMyGrantApplications } from "@/hooks/useGrants";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { format } from "date-fns";

const GrantApplications = () => {
  const { data: applications, isLoading } = useMyGrantApplications();
  const [search, setSearch] = useState("");

  const filteredApplications = applications?.filter(app => 
    app.grant?.title.toLowerCase().includes(search.toLowerCase()) ||
    app.grant?.provider.toLowerCase().includes(search.toLowerCase())
  );

  const statusColors: Record<string, string> = {
    pending: "bg-yellow-500/10 text-yellow-600",
    reviewed: "bg-blue-500/10 text-blue-600",
    approved: "bg-green-500/10 text-green-600",
    rejected: "bg-destructive/10 text-destructive",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-foreground">Grant Applications</h2>
          <p className="text-muted-foreground">Track the status of your agricultural grant applications.</p>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          placeholder="Search grant or provider..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Grant & Provider</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Applied Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Reference</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 font-bold text-muted-foreground">Loading applications...</TableCell>
              </TableRow>
            ) : filteredApplications?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-20">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <FileText className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <p className="text-lg font-bold">No applications found</p>
                    <p className="text-sm text-muted-foreground text-center max-w-xs">
                      You haven't applied for any grants yet. Explore available grants to get started.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredApplications?.map((app) => (
                <TableRow key={app.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-bold text-foreground leading-tight">{app.grant?.title || "Deleted Grant"}</p>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Building2 className="w-3 h-3" />
                        {app.grant?.provider || "Unknown Provider"}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="font-bold">₦{app.grant?.amount.toLocaleString() || "0"}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5 text-sm">
                      <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                      {format(new Date(app.submitted_at), "MMM d, yyyy")}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${statusColors[app.status] || "bg-muted"} border-none capitalize`}>
                      {app.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs text-muted-foreground">
                    #{app.id.slice(0, 8)}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-sm font-bold text-primary">About Review Periods</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Most grant providers take between 14-30 business days to review applications. 
            You will receive a notification and a system update once your application status changes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GrantApplications;
