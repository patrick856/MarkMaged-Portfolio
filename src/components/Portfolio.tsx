import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

// Import new portfolio images
import new1 from "@/assets/new-1.jpg";
import new2 from "@/assets/new-2.jpg";
import new3 from "@/assets/new-3.jpg";
import new4 from "@/assets/new-4.jpg";
import new5 from "@/assets/new-5.png";
import new6 from "@/assets/new-6.jpeg";
import new7 from "@/assets/new-7.png";
import new8 from "@/assets/new-8.jpeg";
import new9 from "@/assets/new-9.png";
import new10 from "@/assets/new-10.png";
import new11 from "@/assets/new-11.jpeg";
import new12 from "@/assets/new-12.png";
import new14 from "@/assets/new-14.jpeg";
import new15 from "@/assets/new-15.jpeg";
import new16 from "@/assets/new-16.png";
import new17 from "@/assets/new-17.jpeg";
import new18 from "@/assets/new-18.jpg";
import new19 from "@/assets/new-19.jpg";
import new20 from "@/assets/new-20.jpg";
import new21 from "@/assets/new-21.jfif";
import new22 from "@/assets/new-22.jfif";
import new23 from "@/assets/new-23.jfif";
import new24 from "@/assets/new-24.png";
import new25 from "@/assets/new-25.jpeg";
import new26 from "@/assets/new-26.png";
import new27 from "@/assets/new-27.png";
import new28 from "@/assets/new-28.png";
import new29 from "@/assets/new-29.png";
import new30 from "@/assets/new-30.png";
import new31 from "@/assets/new-31.png";
import new32 from "@/assets/new-32.png";
import new33 from "@/assets/new-33.png";
import new34 from "@/assets/new-34.png";
import new35 from "@/assets/new-35.png";
import new36 from "@/assets/new-36.png";
import new37 from "@/assets/new-37.png";
import new38 from "@/assets/new-38.jpeg";
import new40 from "@/assets/new-40.png";
import new41 from "@/assets/new-41.png";
import new42 from "@/assets/new-42.png";
import new43 from "@/assets/new-43.png";
import new44 from "@/assets/new-44.png";
import new45 from "@/assets/new-45.jpg";
import new46 from "@/assets/new-46.jfif";
import new47 from "@/assets/new-47.png";
import new48 from "@/assets/new-48.png";
import new49 from "@/assets/new-49.png";
import new50 from "@/assets/new-50.png";
import new51 from "@/assets/new-51.png";

// Import desert images
import ad1 from "@/assets/ad-1.png";
import desertRed3 from "@/assets/desert-red3.png";
import ad4 from "@/assets/ad-4.png";
import desertBlack1 from "@/assets/desert-black1.png";
import desertBlack2 from "@/assets/desert-black2.png";
import desertRed1 from "@/assets/desert-red1.png";
import desertRed2 from "@/assets/desert-red2.png";

// Import front view images
import frontViewBlack2 from "@/assets/front-view-black-2.png";
import frontViewNoFaceBlack from "@/assets/front-view-no-face-black.png";
import frontViewNoFaceRed from "@/assets/front-view-no-face-red.png";
import frontViewRed2 from "@/assets/front-view-red-2.png";
import zipUpBlack from "@/assets/zip-up-black.png";
import frontViewRed from "@/assets/front-view-red.png";

// Featured images (shown at top without titles) - ad1 and desertRed3 first
const featuredImages = [ad1, desertRed3, new1, new2];

// Gallery images (shown below) - with new images at positions 8-9 and rest in the middle
const galleryImages = [new5, new6, new7, frontViewBlack2, frontViewNoFaceBlack, new8, new9, new10, zipUpBlack, frontViewRed, new11, new12, new14, new15, ad4, desertBlack1, desertBlack2, desertRed1, desertRed2, frontViewNoFaceRed, frontViewRed2, new16, new17, new18, new19, new20, new3, new50, new21, new22, new23, new24, new25, new26, new27, new28, new29, new4, new51, new30, new31, new32, new33, new34, new35, new36, new37, new38, new40, new41, new42, new43, new44, new45, new46, new47, new48, new49];

// Video files
const videos = ["/videos/video-1.mp4", "/videos/video-2.mp4", "/videos/video-3.mp4", "/videos/video-4.mp4", "/videos/video-5.mp4", "/videos/video-6.mp4", "/videos/video-7.mp4"];

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="portfolio" className="py-24 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[128px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-5xl md:text-7xl font-bold">
            <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing creative excellence across multimedia production
          </p>
        </div>

        {/* Featured Images Grid - Large Display */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {featuredImages.map((image, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer cinematic-border hover-lift"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <img
                    src={image}
                    alt={`Featured work ${index + 1}`}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-contain bg-muted/20 transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 transition-colors duration-300 rounded-2xl pointer-events-none" />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 border-gold/30 bg-card/95 backdrop-blur-xl">
                <img
                  src={image}
                  alt={`Featured work ${index + 1}`}
                  className="w-full h-auto rounded-lg"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Gallery Grid - Below Featured */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {galleryImages.map((image, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <div
                  className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer cinematic-border hover-lift"
                  style={{ animationDelay: `${(index + 4) * 100}ms` }}
                >
                  <img
                    src={image}
                    alt={`Gallery work ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain bg-muted/20 transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 transition-colors duration-300 rounded-2xl pointer-events-none" />
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 border-gold/30 bg-card/95 backdrop-blur-xl">
                <img
                  src={image}
                  alt={`Gallery work ${index + 1}`}
                  className="w-full h-auto rounded-lg"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Videos Section */}
        <div className="mt-20">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="text-gradient">Videos</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <div
                key={index}
                className="group relative aspect-video overflow-hidden rounded-2xl cinematic-border hover-lift"
              >
                <video
                  src={video}
                  controls
                  className="w-full h-full object-cover"
                  preload="auto"
                  playsInline
                />
                {/* Hover glow effect */}
                <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 transition-colors duration-300 rounded-2xl pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
