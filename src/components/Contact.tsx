import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Send, Instagram, Linkedin, Twitter, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { z } from "zod";

// Validation schema
const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Message must be less than 2000 characters"),
});

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    const validation = contactSchema.safeParse(formData);
    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast.error(firstError.message);
      return;
    }

    setIsSubmitting(true);

    try {
      // Save to database
      const { error: dbError } = await supabase
        .from("contact_messages")
        .insert({
          name: validation.data.name,
          email: validation.data.email,
          message: validation.data.message,
        });

      if (dbError) {
        console.error("Database error:", dbError);
        throw new Error("Failed to save message");
      }

      // Send email notification
      const { error: fnError } = await supabase.functions.invoke("send-contact-notification", {
        body: {
          name: validation.data.name,
          email: validation.data.email,
          message: validation.data.message,
        },
      });

      if (fnError) {
        console.error("Function error:", fnError);
        // Don't throw here - message is saved, just email failed
        console.warn("Email notification failed but message was saved");
      }

      toast.success("Message sent! I'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [{
    icon: Instagram,
    label: "Instagram",
    href: "#"
  }, {
    icon: Linkedin,
    label: "LinkedIn",
    href: "#"
  }, {
    icon: Twitter,
    label: "Twitter",
    href: "#"
  }];

  return <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-5xl md:text-7xl font-bold">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's create something extraordinary together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 bg-card/50 backdrop-blur-sm cinematic-border animate-fade-in-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-foreground mb-2 block">
                  Name
                </label>
                <Input 
                  id="name" 
                  value={formData.name} 
                  onChange={e => setFormData({
                    ...formData,
                    name: e.target.value
                  })} 
                  placeholder="Your name" 
                  required 
                  disabled={isSubmitting}
                  className="bg-background/50 border-border/50 focus:border-gold transition-colors" 
                />
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-semibold text-foreground mb-2 block">
                  Email
                </label>
                <Input 
                  id="email" 
                  type="email" 
                  value={formData.email} 
                  onChange={e => setFormData({
                    ...formData,
                    email: e.target.value
                  })} 
                  placeholder="your.email@example.com" 
                  required 
                  disabled={isSubmitting}
                  className="bg-background/50 border-border/50 focus:border-gold transition-colors" 
                />
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-semibold text-foreground mb-2 block">
                  Message
                </label>
                <Textarea 
                  id="message" 
                  value={formData.message} 
                  onChange={e => setFormData({
                    ...formData,
                    message: e.target.value
                  })} 
                  placeholder="Tell me about your project..." 
                  rows={6} 
                  required 
                  disabled={isSubmitting}
                  className="bg-background/50 border-border/50 focus:border-gold transition-colors resize-none" 
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-gold to-gold-dark hover:shadow-[0_0_40px_hsl(45_100%_55%/0.5)] transition-all duration-300 text-background font-semibold"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-5 w-5" />
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6 animate-fade-in-up" style={{
            animationDelay: "100ms"
          }}>
              <Card className="p-6 bg-card/50 backdrop-blur-sm cinematic-border hover-lift hover-glow group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-background" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <a className="text-muted-foreground hover:text-gold transition-colors" href="mailto:contactmarkmaged@gmail.com">
                      contactmarkmaged@gmail.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-card/50 backdrop-blur-sm cinematic-border hover-lift hover-glow group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-background" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <a className="text-muted-foreground hover:text-gold transition-colors" href="tel:+201025698625">
                      +201025698625
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            {/* Social Links */}
            <div className="space-y-4 animate-fade-in-up" style={{
            animationDelay: "200ms"
          }}>
              <h3 className="text-xl font-bold text-foreground">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map(social => <a key={social.label} href={social.href} aria-label={social.label} className="group w-14 h-14 rounded-xl bg-card/50 backdrop-blur-sm border border-border/30 hover:border-gold/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_hsl(45_100%_55%/0.3)]">
                    <social.icon className="w-6 h-6 text-muted-foreground group-hover:text-gold transition-colors" />
                  </a>)}
              </div>
            </div>

            {/* CTA Card */}
            <Card className="p-8 bg-gradient-to-br from-gold/10 to-accent/10 border-gold/30 backdrop-blur-sm animate-fade-in-up" style={{
            animationDelay: "300ms"
          }}>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Ready to start your project?
              </h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how we can bring your creative vision to life with
                cutting-edge multimedia production.
              </p>
              <Button 
                variant="outline" 
                className="border-gold text-gold hover:bg-gold hover:text-background transition-all duration-300"
                onClick={() => window.open("https://wa.me/201025698625", "_blank")}
              >
                <Phone className="mr-2 h-4 w-4" />
                Schedule a Call
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>;
};
export default Contact;
