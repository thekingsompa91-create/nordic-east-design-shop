import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Newsletter = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-light mb-4 animate-fade-up">
          Bli Inspirerad
        </h2>
        <p className="text-muted-foreground font-light mb-8 animate-fade-up" style={{ animationDelay: '100ms' }}>
          Prenumerera på vårt nyhetsbrev och få 10% rabatt på ditt första köp
        </p>
        
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto animate-fade-up" style={{ animationDelay: '200ms' }}>
          <Input
            type="email"
            placeholder="Din e-postadress"
            className="flex-1 h-12 bg-background border-border/50 focus:border-primary font-light"
          />
          <Button 
            type="submit"
            size="lg"
            className="h-12 px-8 font-light tracking-wide"
          >
            PRENUMERERA
          </Button>
        </form>
        
        <p className="text-xs text-muted-foreground font-light mt-4 animate-fade-up" style={{ animationDelay: '300ms' }}>
          Du kan när som helst avsluta prenumerationen
        </p>
      </div>
    </section>
  );
};

export default Newsletter;