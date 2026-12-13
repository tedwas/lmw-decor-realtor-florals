const questions = [
  ["Do you offer flowers for open houses in Montclair?",
    "Yes. LMW Decor offers open-house floral arrangements for realtors in Montclair, New Jersey and surrounding areas, with delivery and setup. Share your property location and open-house date to discuss availability."],
  ["Can I order a floral closing gift for a real estate client?",
    "Yes. Floral closing gifts and client appreciation arrangements are available, along with seasonal flower arrangements and wreaths. Tell us about the occasion and your preferred date when you inquire."],
  ["Which towns do you serve?",
    "We serve Montclair and surrounding areas. Include the delivery town in your inquiry so we can confirm service for your location. Delivery and setup are provided; specific arrangements are discussed individually."],
  ["How much notice do you need, and what do arrangements cost?",
    "Timing, availability, and pricing are confirmed for each inquiry. Share your preferred date, the service you need, and any budget or design preferences. Submitting an inquiry does not confirm a booking."],
  ["What experience does LMW Decor bring to floral styling?",
    "LMW Decor brings over 20 years of experience as a florist, alongside extensive experience in real estate, staging, interior design, and Airbnb services. This background informs our approach to flowers for homes and client gifts."],
  ["Are staging and design consulting available through this service?",
    "This service launches with open-house flowers, closing gifts, seasonal arrangements, and wreaths. Expanded design consulting and staging are planned for the future. Our existing interior design portfolio is available at lmwdecor.com."],
];

export function FloralFaq() {
  return (
    <section aria-labelledby="floral-faq" className="py-20 bg-card">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h2 id="floral-faq" className="font-serif text-4xl mb-10">Montclair floral services: your questions</h2>
        <div className="divide-y divide-border">
          {questions.map(([question, answer]) => (
            <details key={question} className="py-5 group">
              <summary className="cursor-pointer font-medium text-lg focus-visible:outline-2 focus-visible:outline-primary">{question}</summary>
              <p className="mt-4 text-muted-foreground leading-relaxed">{answer}</p>
            </details>
          ))}
        </div>
        <p className="mt-8">Have another question? <a className="text-primary underline underline-offset-4" href="mailto:info@lmwdecor.com">Email info@lmwdecor.com</a>.</p>
      </div>
    </section>
  );
}