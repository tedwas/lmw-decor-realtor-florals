import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCreateInquiry } from "@workspace/api-client-react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  service: z.enum(["open-house", "client-gifts", "seasonal", "design-staging"], {
    required_error: "Please select a service",
  }),
  eventDate: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(10, "Please tell us a bit about what you're looking for"),
});

type FormValues = z.infer<typeof formSchema>;

export function Inquiry() {
  const [isSuccess, setIsSuccess] = useState(false);
  const createInquiry = useCreateInquiry();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: undefined,
      eventDate: "",
      location: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await createInquiry.mutateAsync({ data });
      setIsSuccess(true);
      form.reset();
    } catch (error) {
      console.error("Failed to submit inquiry:", error);
    }
  };

  return (
    <section id="inquire" className="py-24 bg-card relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/20 -z-10" />
      <div className="absolute -left-32 -bottom-32 w-96 h-96 rounded-full bg-primary/5 blur-3xl -z-10" />

      <div className="container mx-auto px-6 md:px-12 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5 flex flex-col justify-center">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Partner with us.
          </h2>
          <p className="text-lg text-muted-foreground font-light leading-relaxed mb-8">
            Whether you have an upcoming open house in Montclair or wish to prepare memorable closing gifts for your clients, we'd love to hear from you.
          </p>
          <div className="space-y-6">
            <div>
              <h4 className="font-serif text-xl text-foreground mb-2">Location</h4>
              <p className="text-muted-foreground">Delivery and setup in Montclair, NJ and surrounding areas. Include your town so we can confirm service for your location.</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-foreground mb-2">Timeline</h4>
              <p className="text-muted-foreground">Share your preferred date and arrangement needs. Timing, availability, and pricing are confirmed individually.</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-foreground mb-2">Email us</h4>
              <a className="text-primary underline underline-offset-4" href="mailto:info@lmwdecor.com">info@lmwdecor.com</a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-background p-8 md:p-12 shadow-xl">
          {isSuccess ? (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in duration-500 motion-reduce:animate-none">
              <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
              <h3 className="font-serif text-3xl text-foreground">Thank you</h3>
              <p className="text-muted-foreground text-lg max-w-md">
                Your inquiry has been saved. You can also contact us directly at info@lmwdecor.com to discuss your flowers and preferred date.
              </p>
              <Button 
                variant="outline" 
                className="mt-8 rounded-none"
                onClick={() => setIsSuccess(false)}
              >
                Send another inquiry
              </Button>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Full Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Jane Doe" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Email Address *</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="jane@realty.com" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Phone Number</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="(555) 123-4567" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Service of Interest *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus:ring-0 focus:border-primary px-0 rounded-none">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-none">
                            <SelectItem value="open-house">Open House Florals</SelectItem>
                            <SelectItem value="client-gifts">Client Gifts</SelectItem>
                            <SelectItem value="seasonal">Seasonal Wreaths & Decor</SelectItem>
                            <SelectItem value="design-staging">Design Consulting</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="eventDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Date Needed By</FormLabel>
                        <FormControl>
                          <Input type="date" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Listing/Delivery Address</FormLabel>
                        <FormControl>
                          <Input placeholder="Montclair, NJ" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider text-muted-foreground">Project Details *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about the property style, colors, or your client's tastes..." 
                          className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 resize-none min-h-[100px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {createInquiry.isError && (
                  <div className="text-destructive text-sm font-medium">
                    Something went wrong. Please try again or email us directly.
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full rounded-none h-14 text-base bg-foreground text-background hover:bg-foreground/90 transition-colors"
                  disabled={createInquiry.isPending}
                >
                  {createInquiry.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Inquiry"
                  )}
                </Button>
              </form>
            </Form>
          )}
        </div>
      </div>
    </section>
  );
}