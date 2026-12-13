export function Approach() {
  return (
    <section id="approach" className="py-24 bg-card">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 md:order-1">
            <div className="aspect-[4/5] overflow-hidden">
              <img 
                src="/images/open-house-flowers.jpg" 
                alt="Elegant floral arrangement in blue and white porcelain" 
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Floral design inspiration · AI-generated</p>
            <div className="absolute inset-0 border border-primary/20 translate-x-4 -translate-y-4 -z-10" />
          </div>
          <div className="order-1 md:order-2 flex flex-col justify-center">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
              Where design meets <span className="italic text-primary">botanicals.</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                Over 20 years as a florist, with extensive experience in real estate, home staging, interior design, and Airbnb services: that is the background behind LMW Decor’s approach to flowers.
              </p>
              <p>
                We consider flowers as part of the room, not an afterthought. For an open house, that means arrangements that complement the interior. For a closing gift, it means a thoughtful way to mark a client’s next chapter.
              </p>
              <p>
                Our floral service includes delivery and setup in Montclair, New Jersey and surrounding areas. Share your listing, occasion, and preferred date so we can discuss the details with you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}