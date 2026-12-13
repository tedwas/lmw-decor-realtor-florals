import { Sparkles, Gift, Leaf, Home } from "lucide-react";
import { FloralFaq } from "./FloralFaq";

export function Services() {
  const services = [
    {
      id: "open-house",
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: "Open House Florals",
      description: "Statement pieces and elegant countertop arrangements designed to complement the architecture and interior styling of your listing. Sourced fresh and arranged with a decorator's touch.",
      image: "/images/lmw-interior.jpg" // using interior for open house vibe
    },
    {
      id: "client-gifts",
      icon: <Gift className="w-6 h-6 text-primary" />,
      title: "Thoughtful Client Gifts",
      description: "Floral closing gifts and client appreciation arrangements for Montclair-area realtors. Celebrate a new home, thank a seller, or stay in touch with past clients through a thoughtful gift of flowers.",
      image: "/images/client-gift.jpg"
    },
    {
      id: "seasonal",
      icon: <Leaf className="w-6 h-6 text-primary" />,
      title: "Seasonal Arrangements & Wreaths",
      description: "Seasonal flower arrangements and wreaths for client gifts and welcoming homes. Ask about a design for your occasion, with delivery and setup in Montclair and surrounding areas.",
      image: "/images/seasonal-wreath.jpg"
    },
    {
      id: "design-staging",
      icon: <Home className="w-6 h-6 text-primary" />,
      title: "Design Consulting",
      description: "Coming soon: Expanded staging and light design consulting services to help realtors optimize flow, lighting, and styling before a property hits the Montclair market.",
      isComingSoon: true
    }
  ];

  return (
    <><section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">Our Realtor Offerings</h2>
          <p className="text-lg text-muted-foreground font-light">
            Tailored specifically for Montclair real estate professionals who demand a higher standard of presentation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {services.map((service) => (
            <div key={service.id} className="group flex flex-col">
              {service.image ? (
                <div className="relative aspect-[16/10] overflow-hidden mb-8 bg-muted">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
                  />
                  <div className="absolute inset-0 bg-foreground/5 group-hover:bg-transparent transition-colors duration-500" />
                  {service.id !== "open-house" && <span className="absolute bottom-3 left-3 bg-background/95 px-3 py-1 text-xs">Design inspiration · AI-generated</span>}
                </div>
              ) : (
                <div className="relative aspect-[16/10] mb-8 bg-accent/20 border border-primary/10 flex items-center justify-center">
                  <span className="font-serif text-2xl text-primary/40 italic">Coming Soon</span>
                </div>
              )}
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-primary/10 p-3 shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-serif text-foreground mb-3 flex items-center gap-3">
                    {service.title}
                    {service.isComingSoon && (
                      <span className="text-[10px] uppercase tracking-wider font-sans bg-muted text-muted-foreground px-2 py-1">
                        Upcoming
                      </span>
                    )}
                  </h3>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section><FloralFaq /></>
  );
}