import { Button } from "@/components/ui/button";
import heroProduce from "@/assets/hero-produce.jpg";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight text-foreground">
              The #1 Farmers and Buyers Marketplace in
              <span className="text-gradient-primary"> Nigeria</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Connect Farmers to Buyers and Top Agro-Companies to get verified seeds,
              herbicides, fertilizers, grants and machineries for easy farming experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                variant="hero" 
                size="lg" 
                className="text-base px-8 py-6"
                onClick={() => navigate("/auth")}
              >
                Start your Journey Now!!
              </Button>
              <Button 
                variant="hero-outline" 
                size="lg" 
                className="text-base px-8 py-6"
                onClick={() => navigate("/marketplace")}
              >
                Explore Marketplace
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">5,000+</p>
                <p className="text-sm text-muted-foreground">Active Farmers</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">1,200+</p>
                <p className="text-sm text-muted-foreground">Verified Buyers</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-heading font-bold text-foreground">₦2B+</p>
                <p className="text-sm text-muted-foreground">Transactions</p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="hero-blob w-[350px] h-[350px] md:w-[450px] md:h-[450px] lg:w-[520px] lg:h-[520px] overflow-hidden animate-float shadow-2xl">
              <img
                src={heroProduce}
                alt="Fresh farm produce — vegetables and fruits from Nigerian farms"
                className="w-full h-full object-cover"
                width={800}
                height={800}
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-accent/20 blur-2xl" />
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-primary/10 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
