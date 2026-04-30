import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const RFQ = () => {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Your request has been received.", {
      description: "Our atelier team will respond within one business day.",
    });
  };

  return (
    <section id="rfq" className="relative bg-gradient-warm py-28 md:py-40">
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
                <div className="py-20 text-center">
                  <CheckCircle2 className="w-12 h-12 text-bronze mx-auto mb-6" strokeWidth={1.2} />
                  <h3 className="font-serif text-3xl text-espresso mb-3">Thank you.</h3>
                  <p className="text-muted-foreground font-light max-w-md mx-auto">
                    Your request has been received by our atelier. A senior team
                    member will respond within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Field id="name" label="Full Name">
                      <Input id="name" required placeholder="Your name" />
                    </Field>
                    <Field id="company" label="Company / House">
                      <Input id="company" required placeholder="Your house" />
                    </Field>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Field id="email" label="Email">
                      <Input id="email" type="email" required placeholder="you@house.com" />
                    </Field>
                    <Field id="country" label="Country">
                      <Input id="country" required placeholder="Country" />
                    </Field>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Field id="interest" label="Interest">
                      <Select>
                        <SelectTrigger className="rounded-none border-bronze/30 bg-transparent h-11">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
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
                    </Field>
                    <Field id="quantity" label="Estimated Quantity">
                      <Select>
                        <SelectTrigger className="rounded-none border-bronze/30 bg-transparent h-11">
                          <SelectValue placeholder="Select a range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="50-200">50 – 200 units</SelectItem>
                          <SelectItem value="200-1000">200 – 1,000 units</SelectItem>
                          <SelectItem value="1000-5000">1,000 – 5,000 units</SelectItem>
                          <SelectItem value="5000+">5,000+ units</SelectItem>
                          <SelectItem value="sample">Sample request only</SelectItem>
                        </SelectContent>
                      </Select>
                    </Field>
                  </div>

                  <Field id="message" label="Project Details">
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Tell us about your house, your project, and your timeline."
                      className="rounded-none border-bronze/30 bg-transparent resize-none"
                    />
                  </Field>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button type="submit" variant="maison" size="lg">
                      Submit Request
                    </Button>
                    <Button type="button" variant="bronze" size="lg">
                      Order Sample Kit
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Field = ({ id, label, children }: { id: string; label: string; children: React.ReactNode }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="eyebrow text-espresso/70">
      {label}
    </Label>
    <div className="[&_input]:rounded-none [&_input]:border-bronze/30 [&_input]:bg-transparent [&_input]:h-11">
      {children}
    </div>
  </div>
);

export default RFQ;
