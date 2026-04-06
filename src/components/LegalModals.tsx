import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

type LegalModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const PrivacyPolicyModal = ({ isOpen, onClose }: LegalModalProps) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-[700px] max-h-[80vh] flex flex-col p-0 overflow-hidden">
      <DialogHeader className="p-6 pb-2">
        <DialogTitle className="text-2xl font-heading font-bold text-foreground">Privacy Policy</DialogTitle>
        <DialogDescription>Effective Date: April 6, 2026</DialogDescription>
      </DialogHeader>
      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-6 text-muted-foreground leading-relaxed pb-8">
          <section>
            <h4 className="text-foreground font-bold mb-2">1. Information We Collect</h4>
            <p>At Farmer Sales App, we collect information to provide better services to all our users. This includes Information you give us, such as your name, email address, telephone number, or credit card stored with your account. We also collect information about the services you use and how you use them, like when you browse products or view grant opportunities.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">2. How We Use Information</h4>
            <p>We use the information we collect from all our services to provide, maintain, protect, and improve them, to develop new ones, and to protect Farmer Sales App and our users. We also use this information to offer you tailored content – like giving you more relevant product search results and ads.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">3. Transparency and Choice</h4>
            <p>People have different privacy concerns. Our goal is to be clear about what information we collect, so that you can make meaningful choices about how it is used. For example, you can review and edit your account information at any time through your dashboard.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">4. Information You Share</h4>
            <p>Many of our services let you share information with others. Remember that when you share information publicly, it may be indexable by search engines. Our services provide you with different options on sharing and removing your content.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">5. Information Security</h4>
            <p>We work hard to protect Farmer Sales App and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. In particular: We encrypt many of our services using SSL and we review our information collection, storage, and processing practices.</p>
          </section>
        </div>
      </ScrollArea>
      <DialogFooter className="p-4 border-t border-border bg-muted/20">
        <Button onClick={onClose} className="rounded-full px-8">Accept & Close</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export const TermsOfServiceModal = ({ isOpen, onClose }: LegalModalProps) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-[700px] max-h-[80vh] flex flex-col p-0 overflow-hidden">
      <DialogHeader className="p-6 pb-2">
        <DialogTitle className="text-2xl font-heading font-bold text-foreground">Terms of Service</DialogTitle>
        <DialogDescription>Last Updated: April 6, 2026</DialogDescription>
      </DialogHeader>
      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-6 text-muted-foreground leading-relaxed pb-8">
          <section>
            <h4 className="text-foreground font-bold mb-2">1. Your Relationship with Farmer Sales App</h4>
            <p>Your use of Farmer Sales App's products, software, services, and web sites is subject to the terms of a legal agreement between you and us. "Farmer Sales App" means our registered entity in Nigeria. This document explains how the agreement is made up and sets out some of the terms of that agreement.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">2. Accepting the Terms</h4>
            <p>In order to use the Services, you must first agree to the Terms. You may not use the Services if you do not accept the Terms. You can accept the Terms by: (A) clicking to accept or agree to the Terms, where this option is made available to you by Farmer Sales App; or (B) by actually using the Services.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">3. Provision of the Services</h4>
            <p>Farmer Sales App is constantly innovating in order to provide the best possible experience for its users. You acknowledge and agree that the form and nature of the Services which Farmer Sales App provides may change from time to time without prior notice to you.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">4. Use of the Services by You</h4>
            <p>In order to access certain Services, you may be required to provide information about yourself (such as identification or contact details) as part of the registration process for the Service. You agree that any registration information you give to Farmer Sales App will always be accurate, correct, and up to date.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">5. User Conduct and Content</h4>
            <p>You agree that you are solely responsible for (and that Farmer Sales App has no responsibility to you or to any third party for) any Content that you create, transmit, or display while using the Services and for the consequences of your actions by doing so.</p>
          </section>
        </div>
      </ScrollArea>
      <DialogFooter className="p-4 border-t border-border bg-muted/20">
        <Button onClick={onClose} className="rounded-full px-8">Confirm</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export const CookiePolicyModal = ({ isOpen, onClose }: LegalModalProps) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-[700px] max-h-[80vh] flex flex-col p-0 overflow-hidden">
      <DialogHeader className="p-6 pb-2">
        <DialogTitle className="text-2xl font-heading font-bold text-foreground">Cookie Policy</DialogTitle>
        <DialogDescription>How we use tracking technologies.</DialogDescription>
      </DialogHeader>
      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-6 text-muted-foreground leading-relaxed pb-8">
          <section>
            <h4 className="text-foreground font-bold mb-2">1. What are Cookies?</h4>
            <p>Cookies are small text files that are used to store small pieces of information. The cookies are stored on your device when the website is loaded on your browser. These cookies help us make the website function properly, make the website more secure, and provide better user experience.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">2. How we use Cookies</h4>
            <p>As most of the online services, our website uses cookies for a number of purposes. First-party cookies are mostly necessary for the website to function the right way, and they do not collect any of your personally identifiable data.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">3. Types of Cookies we use</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Essential:</strong> Some cookies are essential for you to be able to experience the full functionality of our site.</li>
              <li><strong>Statistics:</strong> These cookies store information like the number of visitors to the website, the number of unique visitors, which pages of the website have been visited, etc.</li>
              <li><strong>Marketing:</strong> Our website displays advertisements. These cookies are used to personalize the advertisements that we show to you so that they are meaningful to you.</li>
            </ul>
          </section>
        </div>
      </ScrollArea>
      <DialogFooter className="p-4 border-t border-border bg-muted/20">
        <Button onClick={onClose} className="rounded-full px-8">Manage Settings</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export const LegalComplianceModal = ({ isOpen, onClose }: LegalModalProps) => (
  <Dialog open={isOpen} onOpenChange={onClose}>
    <DialogContent className="sm:max-w-[700px] max-h-[80vh] flex flex-col p-0 overflow-hidden">
      <DialogHeader className="p-6 pb-2">
        <DialogTitle className="text-2xl font-heading font-bold text-foreground">Legal & Compliance</DialogTitle>
        <DialogDescription>Official platform registration and compliance.</DialogDescription>
      </DialogHeader>
      <ScrollArea className="flex-1 px-6 py-4">
        <div className="space-y-6 text-muted-foreground leading-relaxed pb-8">
          <section>
            <h4 className="text-foreground font-bold mb-2">Company Registration</h4>
            <p>Farmer Sales App is a registered trademark of Farm-Fresh Connect Limited. Registered in Nigeria under the Companies and Allied Matters Act (RC: 12345678). Official business address is located in Abuja, FCT, Nigeria.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">Governing Law</h4>
            <p>These terms and legal policies are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising out of the use of this platform shall be subject to the exclusive jurisdiction of the Nigerian court system.</p>
          </section>
          <section>
            <h4 className="text-foreground font-bold mb-2">Agricultural Compliance</h4>
            <p>All produce sold through this platform is expected to comply with national agricultural standards and food safety regulations. Buyers and Sellers are responsible for ensuring appropriate quality control and certification where required by law.</p>
          </section>
        </div>
      </ScrollArea>
      <DialogFooter className="p-4 border-t border-border bg-muted/20">
        <Button onClick={onClose} className="rounded-full px-8">Understood</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);
