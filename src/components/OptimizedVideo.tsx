import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Play } from "lucide-react";

interface OptimizedVideoProps {
  src: string;
  className?: string;
  containerClassName?: string;
  aspectRatio?: string;
  poster?: string;
}

const OptimizedVideo = ({
  src,
  className,
  containerClassName,
  aspectRatio = "aspect-[9/16]",
  poster,
}: OptimizedVideoProps) => {
  const [isInView, setIsInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "200px",
        threshold: 0.01,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
      setShowControls(true);
    }
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden bg-muted/30",
        aspectRatio,
        containerClassName
      )}
    >
      {/* Placeholder skeleton */}
      {!isInView && (
        <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-muted/30 animate-pulse" />
      )}

      {/* Video element - only render when in view */}
      {isInView && (
        <>
          <video
            ref={videoRef}
            src={src}
            controls={showControls}
            className={cn("w-full h-full object-cover", className)}
            preload="metadata"
            playsInline
            poster={poster}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {/* Play button overlay */}
          {!isPlaying && (
            <button
              onClick={handlePlay}
              className="absolute inset-0 flex items-center justify-center bg-background/20 hover:bg-background/30 transition-colors group"
              aria-label="Play video"
            >
              <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <Play className="w-8 h-8 text-background ml-1" fill="currentColor" />
              </div>
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default OptimizedVideo;
