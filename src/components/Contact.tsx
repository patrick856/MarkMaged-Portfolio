import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Send, Instagram, Linkedin, Twitter } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const socialLinks = [
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
  ];

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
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
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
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
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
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
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  rows={6}
                  required
                  className="bg-background/50 border-border/50 focus:border-gold transition-colors resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-gold to-gold-dark hover:shadow-[0_0_40px_hsl(45_100%_55%/0.5)] transition-all duration-300 text-background font-semibold"
              >
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
              <Card className="p-6 bg-card/50 backdrop-blur-sm cinematic-border hover-lift hover-glow group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6 text-background" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <a
                      href="mailto:mark.maged@example.com"
                      className="text-muted-foreground hover:text-gold transition-colors"
                    >
                      mark.maged@example.com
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
                    <a
                      href="tel:+1234567890"
                      className="text-muted-foreground hover:text-gold transition-colors"
                    >
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            {/* Social Links */}
            <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <h3 className="text-xl font-bold text-foreground">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="group w-14 h-14 rounded-xl bg-card/50 backdrop-blur-sm border border-border/30 hover:border-gold/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_hsl(45_100%_55%/0.3)]"
                  >
                    <social.icon className="w-6 h-6 text-muted-foreground group-hover:text-gold transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <Card className="p-8 bg-gradient-to-br from-gold/10 to-accent/10 border-gold/30 backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: "300ms" }}>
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
              >
                Schedule a Call
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
