const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description: "Sign up as a Farmer, Buyer, or Agro-Company. Verify your identity in minutes.",
  },
  {
    number: "02",
    title: "List or Browse Products",
    description: "Farmers list their produce. Buyers browse and filter by category, location, and price.",
  },
  {
    number: "03",
    title: "Place Orders & Connect",
    description: "Buyers place orders directly. Farmers connect with agro-companies for seeds and inputs.",
  },
  {
    number: "04",
    title: "Deliver & Get Paid",
    description: "Produce gets delivered through logistics partners. Secure payments processed instantly.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg">
            Get started in four simple steps and transform your farming or buying experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-heading font-bold text-primary">
                  {step.number}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-border" />
              )}
              <h3 className="text-lg font-heading font-bold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
