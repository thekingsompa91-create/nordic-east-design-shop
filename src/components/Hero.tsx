import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-home.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40" />
      </div>
      
      <div className="relative h-full flex items-center justify-center">
        <div className="text-center text-white px-6 max-w-4xl mx-auto animate-fade-up">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light mb-6 tracking-tight">
            Skandinavisk Elegans
          </h1>
          <p className="text-lg md:text-xl font-light mb-8 max-w-2xl mx-auto opacity-90">
            Upptäck vårt handplockade sortiment av exklusiv heminredning som förenar tidlös design med modern funktionalitet
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-light tracking-wide px-8 py-6 text-base"
            >
              UTFORSKA KOLLEKTIONEN
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary font-light tracking-wide px-8 py-6 text-base"
            >
              VÅRA NYHETER
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;