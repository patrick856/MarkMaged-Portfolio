import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        heroRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Force video to play immediately
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const scrollToPortfolio = () => {
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Video Background */}
      <div
        ref={heroRef}
        className="absolute inset-0 w-full h-full transition-transform duration-100"
      >
        {/* Dark overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(0_0%_4%/0.8)_100%)] z-10" />
        
        {/* Video element */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster=""
          className="absolute inset-0 w-full h-full object-cover scale-105"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        
        {/* Animated glow overlay */}
        <div className="absolute inset-0 z-10 opacity-30 animate-pulse" style={{
          background: 'radial-gradient(ellipse at 50% 50%, hsl(45 100% 55% / 0.15) 0%, transparent 60%)'
        }} />
        
        {/* Grid overlay for tech feel */}
        <div className="absolute inset-0 opacity-10 z-10" style={{
          backgroundImage: `linear-gradient(hsl(45 100% 55% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(45 100% 55% / 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center px-6">
        <div className="text-center space-y-8 animate-fade-in-up">
          {/* Name */}
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter">
            <span className="text-gradient">Mark</span>
            <br />
            <span className="text-foreground">Maged</span>
          </h1>

          {/* Title */}
          <div className="space-y-2">
            <p className="text-xl md:text-3xl text-muted-foreground font-light tracking-wider">
              AI Creative Multi Media Producer
            </p>
            <div className="h-px w-64 mx-auto bg-gradient-to-r from-transparent via-gold to-transparent animate-glow-pulse" />
          </div>

          {/* CTA */}
          <div className="pt-8">
            <Button
              size="lg"
              onClick={scrollToPortfolio}
              className="group bg-gradient-to-r from-gold to-gold-dark hover:shadow-[0_0_40px_hsl(45_100%_55%/0.5)] transition-all duration-300 text-background font-semibold px-8 py-6 text-lg rounded-full"
            >
              Explore My Work
              <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-px h-16 bg-gradient-to-b from-gold to-transparent" />
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 bg-gold rounded-full animate-glow-pulse z-20" />
      <div className="absolute top-1/3 right-20 w-1 h-1 bg-gold-light rounded-full animate-glow-pulse delay-300 z-20" />
      <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-gold rounded-full animate-glow-pulse delay-700 z-20" />
    </section>
  );
};

export default Hero;
