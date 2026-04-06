import { useState } from "react";
import { 
  Plus, 
  Search, 
  FileText, 
  ArrowRight, 
  LayoutDashboard, 
  Store 
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GrantCard from "@/components/GrantCard";
import { useAllGrants, useGrantMutations, GrantData } from "@/hooks/useGrants";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

const Grants = () => {
  const { user, userRole } = useAuth();
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { data: grants, isLoading } = useAllGrants(activeCategory);
  const { submitApplication } = useGrantMutations();
  
  const [selectedGrant, setSelectedGrant] = useState<GrantData | null>(null);
  const [notes, setNotes] = useState("");

  const filteredGrants = grants?.filter(g => 
    g.title.toLowerCase().includes(search.toLowerCase()) ||
    g.provider.toLowerCase().includes(search.toLowerCase())
  );

  const categories = ["All", "Equipment", "Safety", "Livestock", "Inputs"];

  const handleApply = async () => {
    if (!selectedGrant) return;
    try {
      await submitApplication.mutateAsync({ 
        grant_id: selectedGrant.id, 
        notes 
      });
      setSelectedGrant(null);
      setNotes("");
    } catch (e) {
      // Error handled by mutation toast
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="pt-24 pb-12 bg-green-light relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
                Agricultural Grants
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Empowering smallholder farmers across Nigeria through financial support and resources. 
                Explore verified grants from government agencies and NGOs.
              </p>
            </div>
            {userRole === "farmer" && (
              <Button 
                variant="outline" 
                className="gap-2 rounded-full border-primary/20 hover:bg-primary/10 text-primary font-bold shadow-sm"
                onClick={() => window.location.href = "/dashboard/grant-applications"}
              >
                <LayoutDashboard className="w-5 h-5" /> View My Applications
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="border-b border-border bg-card sticky top-16 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4">
            <div className="flex gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className="rounded-full px-5 whitespace-nowrap font-bold"
                >
                  {cat}
                </Button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search grants or providers..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-10 rounded-full border-border bg-muted/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grant Listing */}
      <section className="py-12 flex-1">
        <div className="container mx-auto px-4 text-center mb-10">
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Fetching available opportunities..." : `Showing ${filteredGrants?.length || 0} active grant opportunity`}
          </p>
        </div>

        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map(n => (
                <div key={n} className="h-64 rounded-2xl bg-muted animate-pulse border border-border" />
              ))}
            </div>
          ) : filteredGrants && filteredGrants.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
              {filteredGrants.map((grant) => (
                <GrantCard 
                  key={grant.id} 
                  grant={grant} 
                  onApply={(g) => setSelectedGrant(g)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card rounded-3xl border-2 border-dashed border-border max-w-2xl mx-auto px-10">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-2xl font-heading font-bold text-foreground mb-2">No grants found</p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                We couldn't find any grants matching your search or selected category. 
                Keep a watch as we update this section weekly with new verified opportunities.
              </p>
              <Button 
                variant="outline" 
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="rounded-full px-8 border-primary/20 text-primary font-bold"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Application Dialog */}
      <Dialog open={!!selectedGrant} onOpenChange={() => setSelectedGrant(null)}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-heading font-bold flex items-center gap-2">
              <Store className="w-6 h-6 text-primary" /> Application Form
            </DialogTitle>
            <DialogDescription className="text-base">
              Apply for <strong>{selectedGrant?.title}</strong> by {selectedGrant?.provider}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="space-y-3">
              <label className="text-sm font-bold text-foreground uppercase tracking-wider">
                Statement of Need / Purpose
              </label>
              <Textarea 
                placeholder="Briefly explain how you will use this grant to expand your agricultural business..."
                className="min-h-[150px] resize-none border-border focus:border-primary/50 text-base"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <p className="text-xs text-muted-foreground leading-relaxed italic">
                Tip: Clearly state your farm size, current crops/livestock, and how this specific grant will improve your yield or safety.
              </p>
            </div>
          </div>
          <DialogFooter className="gap-3 sm:gap-0">
            <Button variant="ghost" onClick={() => setSelectedGrant(null)} className="font-bold">
              Cancel
            </Button>
            <Button 
              className="gap-2 px-8 font-bold shadow-lg shadow-primary/20"
              onClick={handleApply}
              disabled={submitApplication.isPending || !notes.trim()}
            >
              Confirm Submission <ArrowRight className="w-4 h-4" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Grants;
