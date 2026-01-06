import { useState } from "react";

// New uploaded images
import new52 from "@/assets/new-52.png";
import new53 from "@/assets/new-53.png";
import new54 from "@/assets/new-54.png";
import new55 from "@/assets/new-55.png";
import new56 from "@/assets/new-56.png";
import new57 from "@/assets/new-57.png";
import new58 from "@/assets/new-58.png";
import new59 from "@/assets/new-59.png";
import new60 from "@/assets/new-60.png";
import new61 from "@/assets/new-61.png";
import new62 from "@/assets/new-62.png";
import new63 from "@/assets/new-63.png";
import new64 from "@/assets/new-64.jpg";
import new65 from "@/assets/new-65.jpg";
import new66 from "@/assets/new-66.png";
import new67 from "@/assets/new-67.jpg";
import new68 from "@/assets/new-68.jpg";
import new69 from "@/assets/new-69.jpg";
import new70 from "@/assets/new-70.jpg";
import new71 from "@/assets/new-71.jpg";
import new72 from "@/assets/new-72.jpg";
import new73 from "@/assets/new-73.jpg";
import new74 from "@/assets/new-74.png";
import new75 from "@/assets/new-75.png";
import new76 from "@/assets/new-76.png";
import new77 from "@/assets/new-77.jpeg";
import new78 from "@/assets/new-78.png";
import new79 from "@/assets/new-79.jpeg";

// Render images
import render27 from "@/assets/render-27.png";
import render28 from "@/assets/render-28.png";
import render36 from "@/assets/render-36.png";
import render39 from "@/assets/render-39.png";
import render40 from "@/assets/render-40.png";
import render41 from "@/assets/render-41.png";

// Studio & post images
import postGroup from "@/assets/post-group.jpg";
import instaGrid from "@/assets/insta-grid.png";
import postStudio1 from "@/assets/post-studio-1.png";
import postStudio2 from "@/assets/post-studio-2.jpg";
import postStudio3 from "@/assets/post-studio-3.jpg";
import postStudio4 from "@/assets/post-studio-4.jpg";
import studioWhite from "@/assets/studio-white.jpg";
import studioBlack from "@/assets/studio-black.jpg";

// Import gallery images
import frontFace from "@/assets/front-face.jpg";
import desertRed3 from "@/assets/desert-red3.png";
import desertRed2 from "@/assets/desert-red2.png";
import desertBlack2 from "@/assets/desert-black2.png";
import frontViewNoFaceBlack from "@/assets/front-view-no-face-black.png";
import frontViewNoFaceRed from "@/assets/front-view-no-face-red.jpg";
import frontViewRed4 from "@/assets/front-view-red-4.png";
import frontViewBlack4 from "@/assets/front-view-black-4.png";

// Previous gallery images
import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";

// Coastal images
import coastal1 from "@/assets/coastal-1.jpg";
import coastal2 from "@/assets/coastal-2.jpg";
import coastal3 from "@/assets/coastal-3.jpg";

// All gallery images - newest first
const allImages = [
  render27, render28, render36, render39, render40, render41, postGroup,
  studioWhite, studioBlack,
  instaGrid, postStudio1, postStudio2, postStudio3, postStudio4,
  new62,
  frontFace, desertRed3, desertRed2, desertBlack2,
  frontViewNoFaceBlack, frontViewNoFaceRed, frontViewRed4, frontViewBlack4,
  gallery1, gallery2, gallery3, gallery4, gallery5,
  coastal1, coastal2, coastal3,
  new52, new53, new54, new55, new56, new57, new58, new59, new60, new61,
  new63, new64, new65, new66, new67, new68, new69, new70, new71, new72, new73, new74, new75, new76, new77, new78, new79
];

// Video files from Cloud storage
const videos = [
  "https://ykfvojoicemjlfujftmi.supabase.co/storage/v1/object/public/videos//nirv 1 .mp4",
  "https://ykfvojoicemjlfujftmi.supabase.co/storage/v1/object/public/videos//NIRV V2.mp4",
  "https://ykfvojoicemjlfujftmi.supabase.co/storage/v1/object/public/videos//portfoli 2.mp4",
  "https://ykfvojoicemjlfujftmi.supabase.co/storage/v1/object/public/videos//portfoli m.mp4"
];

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

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {allImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl cinematic-border hover-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={image}
                alt={`Gallery work ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Hover glow effect */}
              <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/50 transition-colors duration-300 rounded-2xl pointer-events-none" />
            </div>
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
                className="group relative aspect-[9/16] overflow-hidden rounded-2xl cinematic-border hover-lift"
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
