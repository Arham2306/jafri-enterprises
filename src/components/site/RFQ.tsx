import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const rfqSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  country: z.string().min(2, "Country is required"),
  interest: z.string({
    required_error: "Please select an area of interest",
  }),
  quantity: z.string({
    required_error: "Please select an estimated quantity",
  }),
  message: z.string().optional(),
});

type RFQFormValues = z.infer<typeof rfqSchema>;

const RFQ = () => {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<RFQFormValues>({
    resolver: zodResolver(rfqSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      country: "",
      interest: "",
      quantity: "",
      message: "",
    },
  });

  const onSubmit = (data: RFQFormValues) => {
    console.log("Form submitted:", data);
    setSubmitted(true);
    toast.success("Your request has been received.", {
      description: "Our atelier team will respond within one business day.",
    });
  };

  return (
    <section id="rfq" className="relative bg-gradient-warm py-16 md:py-40">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow mb-6">Begin a Conversation</p>
            <h2 className="display-serif text-espresso text-4xl md:text-6xl text-balance">
              Request a quote,
              <span className="block italic text-cognac">or simply a sample.</span>
            </h2>
            <div className="bronze-line my-8 max-w-[120px]" />
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light max-w-md">
              Share a few details about your house and your project. Within one
              business day, a member of our atelier team will respond personally
              to begin the conversation.
            </p>

            <div className="mt-12 space-y-6 max-w-md">
              {[
                "Personal response from the atelier team",
                "Sample kit shipped worldwide",
                "Full NDA & private-label discretion",
                "MOQ from 50 pieces · No-obligation quote",
              ].map((line) => (
                <div key={line} className="flex items-start gap-4">
                  <CheckCircle2 className="w-4 h-4 text-bronze mt-1 shrink-0" strokeWidth={1.4} />
                  <p className="text-sm text-espresso/80 font-light">{line}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 reveal">
            <div className="bg-ivory p-8 md:p-12 shadow-elegant border border-bronze/20">
              {submitted ? (
                <div className="py-20 text-center animate-fade-in">
                  <CheckCircle2 className="w-12 h-12 text-bronze mx-auto mb-6" strokeWidth={1.2} />
                  <h3 className="font-serif text-3xl text-espresso mb-3">Thank you.</h3>
                  <p className="text-muted-foreground font-light max-w-md mx-auto">
                    Your request has been received by our atelier. A senior team
                    member will respond within one business day.
                  </p>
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
                            <FormLabel className="eyebrow text-espresso/70">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" className="rounded-none border-bronze/30 bg-transparent h-11" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs text-red-700/80" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="eyebrow text-espresso/70">Company / House</FormLabel>
                            <FormControl>
                              <Input placeholder="Your house" className="rounded-none border-bronze/30 bg-transparent h-11" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs text-red-700/80" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="eyebrow text-espresso/70">Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="you@house.com" className="rounded-none border-bronze/30 bg-transparent h-11" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs text-red-700/80" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="eyebrow text-espresso/70">Country</FormLabel>
                            <FormControl>
                              <Input placeholder="Country" className="rounded-none border-bronze/30 bg-transparent h-11" {...field} />
                            </FormControl>
                            <FormMessage className="text-xs text-red-700/80" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="interest"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="eyebrow text-espresso/70">Interest</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-bronze/30 bg-transparent h-11">
                                  <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="jackets">Leather Jackets</SelectItem>
                                <SelectItem value="handbags">Handbags</SelectItem>
                                <SelectItem value="wallets">Wallets & SLG</SelectItem>
                                <SelectItem value="belts">Belts</SelectItem>
                                <SelectItem value="duffle">Duffle & Travel</SelectItem>
                                <SelectItem value="oem">Bespoke / Private Label</SelectItem>
                                <SelectItem value="leather">Raw Leather Manufacturing</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-xs text-red-700/80" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="eyebrow text-espresso/70">Estimated Quantity</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-none border-bronze/30 bg-transparent h-11">
                                  <SelectValue placeholder="Select a range" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="50-200">50 – 200 units</SelectItem>
                                <SelectItem value="200-1000">200 – 1,000 units</SelectItem>
                                <SelectItem value="1000-5000">1,000 – 5,000 units</SelectItem>
                                <SelectItem value="5000+">5,000+ units</SelectItem>
                                <SelectItem value="sample">Sample request only</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-xs text-red-700/80" />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="eyebrow text-espresso/70">Project Details</FormLabel>
                          <FormControl>
                            <Textarea
                              rows={5}
                              placeholder="Tell us about your house, your project, and your timeline."
                              className="rounded-none border-bronze/30 bg-transparent resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-xs text-red-700/80" />
                        </FormItem>
                      )}
                    />

                    <div className="flex flex-wrap gap-4 pt-4">
                      <Button type="submit" variant="maison" size="lg" className="hover:-translate-y-1 transition-transform duration-300">
                        Submit Request
                      </Button>
                      <Button type="button" variant="bronze" size="lg" className="hover:-translate-y-1 transition-transform duration-300" onClick={() => form.setValue("quantity", "sample")}>
                        Order Sample Kit
                      </Button>
                    </div>
                  </form>
                </Form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RFQ;
