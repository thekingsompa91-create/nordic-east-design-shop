import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Skandinavisk Fåtölj",
    price: "8 999 kr",
    category: "Möbler",
    isNew: true
  },
  {
    id: 2,
    name: "Keramikvas Set",
    price: "1 299 kr",
    category: "Dekoration",
    isNew: false
  },
  {
    id: 3,
    name: "Taklampa Nordic",
    price: "3 499 kr",
    category: "Belysning",
    isNew: true
  },
  {
    id: 4,
    name: "Linnekuddar 2-pack",
    price: "799 kr",
    category: "Textilier",
    isNew: false
  }
];

const FeaturedProducts = () => {
  return (
    <section className="py-20 px-6 bg-gradient-subtle">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4">
            Utvalda Favoriter
          </h2>
          <p className="text-muted-foreground font-light max-w-2xl mx-auto">
            Våra mest älskade produkter just nu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden bg-muted rounded-sm aspect-square mb-4">
                {product.isNew && (
                  <span className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground px-3 py-1 text-xs font-light tracking-wide">
                    NYHET
                  </span>
                )}
                <div className="w-full h-full bg-gradient-to-br from-muted to-secondary" />
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              </div>
              
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-light tracking-wide uppercase">
                  {product.category}
                </p>
                <h3 className="font-sans text-lg font-normal group-hover:text-accent transition-colors">
                  {product.name}
                </h3>
                <p className="text-foreground font-light">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-up" style={{ animationDelay: '400ms' }}>
          <Button 
            size="lg"
            variant="outline"
            className="font-light tracking-wide px-8 py-6"
          >
            SE ALLA PRODUKTER
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;