const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-lg">
                F
              </span>
              <span className="font-heading text-xl font-bold">armer Sales App</span>
            </div>
            <p className="text-background/60 text-sm leading-relaxed">
              Nigeria's #1 platform connecting farmers, buyers, and agro-companies for a better agricultural future.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Platform</h4>
            <ul className="space-y-2 text-background/60 text-sm">
              <li><a href="#" className="hover:text-background transition-colors">Marketplace</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Agro-Companies</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Grants</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Logistics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-background/60 text-sm">
              <li><a href="#" className="hover:text-background transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-2 text-background/60 text-sm">
              <li><a href="#" className="hover:text-background transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/40 text-sm">
          © {new Date().getFullYear()} Farmer Sales App. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
