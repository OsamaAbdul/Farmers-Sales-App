import { ShoppingCart, Leaf, Award, Truck, ShieldCheck, Sprout } from "lucide-react";

const features = [
  {
    icon: ShoppingCart,
    title: "Farm Marketplace",
    description: "List and sell your farm produce directly to buyers across Nigeria with transparent pricing.",
  },
  {
    icon: Sprout,
    title: "Verified Seeds & Inputs",
    description: "Access certified seeds with prescribed herbicides from top agro-companies. No guesswork.",
  },
  {
    icon: Award,
    title: "Grant Applications",
    description: "Apply for agricultural grants and get verified by government agro-agencies seamlessly.",
  },
  {
    icon: Truck,
    title: "Delivery & Logistics",
    description: "Buyers get farm produce delivered to their doorstep through our trusted logistics partners.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Companies",
    description: "Connect with vetted agro-companies for quality-assured products and services.",
  },
  {
    icon: Leaf,
    title: "Smart Farm Advice",
    description: "Get expert recommendations on the right inputs for your specific crop and soil type.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 lg:py-28 bg-green-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Everything Farmers & Buyers Need
          </h2>
          <p className="text-muted-foreground text-lg">
            A complete ecosystem connecting farmers, buyers, and agro-companies for a thriving agricultural economy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group bg-card rounded-xl p-8 shadow-sm hover:shadow-lg border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
