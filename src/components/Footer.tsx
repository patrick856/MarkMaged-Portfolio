import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-12 px-6 border-t border-border/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2">
              <span className="text-gradient">Mark Maged</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI Creative Multi Media Producer
            </p>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>© 2024 Mark Maged. Made with</span>
            <Heart className="w-4 h-4 text-gold fill-gold animate-pulse" />
          </div>
        </div>

        {/* Decorative line */}
        <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      </div>
    </footer>
  );
};

export default Footer;
