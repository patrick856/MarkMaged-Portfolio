import { useEffect, useRef, useState } from 'react';
import modelImg from '@/assets/model.png';
import hoodieImg from '@/assets/hoodie.png';
import pantsImg from '@/assets/pants.png';
import shoesImg from '@/assets/shoes.png';

const ModelFloat = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePos({ x: x * 15, y: y * 15 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingItems = [
    {
      id: 'hoodie',
      src: hoodieImg,
      label: 'HOODIE — ROUH',
      position: 'top-[15%] left-[5%] md:left-[10%]',
      size: 'w-32 md:w-48 lg:w-56',
      delay: '0s',
      parallaxMultiplier: 1.2,
    },
    {
      id: 'pants',
      src: pantsImg,
      label: 'PANTS — ROUH',
      position: 'bottom-[20%] left-[5%] md:left-[8%]',
      size: 'w-28 md:w-40 lg:w-48',
      delay: '0.5s',
      parallaxMultiplier: 0.8,
    },
    {
      id: 'shoes',
      src: shoesImg,
      label: 'SHOES — ROUH',
      position: 'bottom-[15%] right-[5%] md:right-[10%]',
      size: 'w-28 md:w-40 lg:w-48',
      delay: '1s',
      parallaxMultiplier: 1.5,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-background py-20"
    >
      {/* Background elements matching site theme */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(0_0%_4%)_100%)]" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(hsl(45 100% 55% / 0.05) 1px, transparent 1px), linear-gradient(90deg, hsl(45 100% 55% / 0.05) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Section Title */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-sm md:text-base tracking-[0.3em] text-gold/80 uppercase mb-4 font-light">
          ROUH — Last Vision
        </h2>
        <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
          Cinematic Fit Breakdown
        </h3>
        <div className="mt-4 w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto" />
      </div>

      {/* Floating Composition Container */}
      <div className="relative h-[70vh] md:h-[80vh] max-w-7xl mx-auto">
        {/* Central Model */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
          style={{
            transform: `translate(-50%, -50%) translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)`,
          }}
        >
          {/* Model shadow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 md:w-64 h-8 bg-black/30 blur-xl rounded-full" />
          <img
            src={modelImg}
            alt="ROUH Model"
            className="h-[50vh] md:h-[65vh] w-auto object-contain drop-shadow-2xl"
            loading="eager"
            decoding="async"
          />
        </div>

        {/* Floating Items */}
        {floatingItems.map((item) => (
          <div
            key={item.id}
            className={`absolute ${item.position} z-10 group`}
            style={{
              transform: `translate(${mousePos.x * item.parallaxMultiplier}px, ${mousePos.y * item.parallaxMultiplier}px)`,
              animationDelay: item.delay,
            }}
          >
            {/* Item container with float animation */}
            <div
              className="relative animate-float-slow"
              style={{ animationDelay: item.delay }}
            >
              {/* Soft shadow */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-black/20 blur-lg rounded-full" />
              
              {/* Image with 3D rotation */}
              <div
                className="transition-transform duration-500"
                style={{
                  transform: `perspective(1000px) rotateX(${mousePos.y * 0.1}deg) rotateY(${mousePos.x * 0.15}deg)`,
                }}
              >
                <img
                  src={item.src}
                  alt={item.label}
                  className={`${item.size} object-contain drop-shadow-xl transition-all duration-300 group-hover:scale-105`}
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Label */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <span className="text-xs md:text-sm tracking-[0.2em] text-foreground/70 font-light uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.label}
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Decorative orbital ring */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full border border-gold/10 pointer-events-none"
          style={{
            transform: `translate(-50%, -50%) rotateX(70deg) rotateZ(${mousePos.x * 2}deg)`,
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full border border-gold/5 pointer-events-none"
          style={{
            transform: `translate(-50%, -50%) rotateX(70deg) rotateZ(${-mousePos.x * 3}deg)`,
          }}
        />

        {/* Floating particles */}
        <div className="absolute top-1/4 right-1/4 w-1 h-1 bg-gold rounded-full animate-glow-pulse" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-gold-light rounded-full animate-glow-pulse delay-500" />
        <div className="absolute top-1/2 right-1/5 w-1 h-1 bg-gold rounded-full animate-glow-pulse delay-1000" />
      </div>
    </section>
  );
};

export default ModelFloat;
