export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col gap-4">
          <img
            src="/images/lmw-logo.png"
            alt="LMW Decor Logo"
            className="h-16 w-auto object-contain brightness-0 invert opacity-90"
          />
          <p className="text-background/70 max-w-sm font-light mt-4">
            Bringing a decorator's eye to florals, client gifts, and styling for Montclair's most distinct properties.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-xl mb-2 text-primary-foreground">Explore</h3>
          <a href="#approach" className="text-background/70 hover:text-white transition-colors">Approach</a>
          <a href="#services" className="text-background/70 hover:text-white transition-colors">Services</a>
          <a href="#inquire" className="text-background/70 hover:text-white transition-colors">Inquire</a>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-xl mb-2 text-primary-foreground">LMW Decor</h3>
          <p className="text-background/70">Delivery and setup in Montclair, NJ and surrounding areas.</p>
          <a href="mailto:info@lmwdecor.com" className="text-background/90 underline underline-offset-4">info@lmwdecor.com</a>
          <a href="https://www.lmwdecor.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors inline-flex items-center gap-1 font-medium mt-2">
            Visit Design Portfolio &rarr;
          </a>
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-background/10 text-sm text-background/50 flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} LMW Decor. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Elevating real estate impressions.</p>
      </div>
    </footer>
  );
}