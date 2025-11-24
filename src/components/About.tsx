import { Sparkles, Layers, Video, Palette } from "lucide-react";
import { Card } from "@/components/ui/card";

const skills = [
  {
    icon: Layers,
    title: "3D Design",
    description: "Creating stunning three-dimensional visuals and product renderings",
  },
  {
    icon: Sparkles,
    title: "AI Multimedia",
    description: "Leveraging cutting-edge AI tools for creative production",
  },
  {
    icon: Video,
    title: "Motion Graphics",
    description: "Bringing stories to life through dynamic video editing and animation",
  },
  {
    icon: Palette,
    title: "Branding",
    description: "Developing comprehensive visual identities and brand experiences",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold">
                About <span className="text-gradient">Me</span>
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-gold to-transparent" />
            </div>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm Mark Maged, an AI Creative Multi Media Producer specializing in
                transforming ideas into captivating visual experiences.
              </p>
              <p>
                With expertise spanning 3D design, motion graphics, and AI-powered
                content creation, I bring a unique blend of technical skill and
                artistic vision to every project.
              </p>
              <p>
                My work is characterized by attention to detail, innovative use of
                technology, and a commitment to pushing creative boundaries.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-gradient">100+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-gradient">5+</div>
                <div className="text-sm text-muted-foreground">Years</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-gradient">50+</div>
                <div className="text-sm text-muted-foreground">Clients</div>
              </div>
            </div>
          </div>

          {/* Right side - Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <Card
                key={skill.title}
                className="group p-6 bg-card/50 backdrop-blur-sm cinematic-border hover-lift hover-glow"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <skill.icon className="w-7 h-7 text-background" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">
                      {skill.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
