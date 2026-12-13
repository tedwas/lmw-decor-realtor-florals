import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex items-center pt-32 pb-16 lg:min-h-[90vh] lg:pt-24 lg:pb-0 overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Text Content */}
        <div className="lg:col-span-6 z-10">
          <div className="inline-block px-3 py-1 mb-6 border border-primary/20 text-primary text-xs font-semibold tracking-widest uppercase bg-primary/5">
            For Montclair Realtors
          </div>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-foreground mb-6">
            Open-house flowers <br className="hidden md:block" />
            <span className="italic text-primary">in Montclair, NJ.</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            LMW Decor creates open-house flowers, floral closing gifts, seasonal arrangements, and wreaths for realtors in Montclair and surrounding areas. With over 20 years of floral experience, we bring a decorator’s eye to every arrangement—with delivery and setup.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild className="rounded-none bg-primary text-primary-foreground hover:bg-primary/90 text-base h-14 px-8">
              <a href="#services">Explore Offerings</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-none border-foreground/20 hover:bg-foreground/5 text-base h-14 px-8">
              <a href="#inquire">Partner With Us</a>
            </Button>
          </div>
        </div>

        {/* Image Grid */}
        <div className="lg:col-span-6 relative h-60 w-full sm:h-80 lg:h-[600px]">
          <div className="absolute top-0 right-0 hidden lg:block w-4/5 h-[90%] bg-accent/30 -z-10 translate-x-4 translate-y-4" />
          <img 
            src="/images/lmw-interior.jpg" 
            alt="LMW Decor Interior Inspiration" 
            className="w-full h-full object-cover shadow-2xl object-center"
          />
          {/* Floating decorative element */}
          <div className="absolute -bottom-8 -left-8 hidden lg:block bg-background p-4 shadow-xl max-w-xs">
            <img 
              src="/images/open-house-flowers.jpg" 
              alt="Floral Arrangement Inspiration" 
              className="w-full h-48 object-cover"
            />
            <p className="text-xs uppercase tracking-widest text-muted-foreground mt-3 text-center">
              Design inspiration · AI-generated
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}