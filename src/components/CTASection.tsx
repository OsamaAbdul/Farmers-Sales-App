import { Button } from "@/components/ui/button";
import farmlandAerial from "@/assets/farmland-aerial.jpg";

const CTASection = () => {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={farmlandAerial}
          alt="Aerial view of Nigerian farmlands"
          className="w-full h-full object-cover"
          loading="lazy"
          width={1920}
          height={600}
        />
        <div className="absolute inset-0 bg-green-dark/80" />
      </div>
      <div className="relative container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6 max-w-3xl mx-auto">
          Ready to Transform Your Agricultural Journey?
        </h2>
        <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
          Join thousands of farmers and buyers already benefiting from Nigeria's most trusted agro-marketplace.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button variant="hero" size="lg" className="text-base px-10 py-6 bg-accent text-accent-foreground hover:bg-accent/90">
            Register as Farmer
          </Button>
          <Button variant="hero-outline" size="lg" className="text-base px-10 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground">
            Register as Buyer
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
