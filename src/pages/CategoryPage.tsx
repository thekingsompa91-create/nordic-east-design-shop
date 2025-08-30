import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Filter, Grid, List } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categoryData = {
  mobler: {
    title: "Möbler",
    description: "Tidlösa designmöbler för det moderna hemmet",
    products: [
      { id: 1, name: "Skandinavisk Fåtölj", price: "8 999 kr", category: "Lounge" },
      { id: 2, name: "Ek Matbord", price: "12 499 kr", category: "Matsal" },
      { id: 3, name: "Modulär Soffa", price: "18 999 kr", category: "Vardagsrum" },
      { id: 4, name: "Skrivbord i Valnöt", price: "6 499 kr", category: "Kontor" },
      { id: 5, name: "Bokhylla Nordic", price: "4 999 kr", category: "Förvaring" },
      { id: 6, name: "Sängram i Ek", price: "9 999 kr", category: "Sovrum" },
      { id: 7, name: "TV-bänk Minimalist", price: "5 499 kr", category: "Vardagsrum" },
      { id: 8, name: "Hallbänk med Förvaring", price: "3 999 kr", category: "Hall" },
    ]
  },
  belysning: {
    title: "Belysning",
    description: "Skapa den perfekta atmosfären med vår belysning",
    products: [
      { id: 1, name: "Taklampa Nordic", price: "3 499 kr", category: "Taklampor" },
      { id: 2, name: "Golvlampa Arc", price: "2 899 kr", category: "Golvlampor" },
      { id: 3, name: "Bordslampa Mässing", price: "1 499 kr", category: "Bordslampor" },
      { id: 4, name: "Pendel Set 3-pack", price: "4 999 kr", category: "Pendlar" },
      { id: 5, name: "Vägglampa Swing", price: "1 899 kr", category: "Vägglampor" },
      { id: 6, name: "LED Panel Modern", price: "2 499 kr", category: "Taklampor" },
      { id: 7, name: "Spotlight Rail", price: "3 299 kr", category: "Spotlights" },
      { id: 8, name: "Utomhuslampa", price: "1 999 kr", category: "Utomhus" },
    ]
  },
  textilier: {
    title: "Textilier",
    description: "Mjuka textilier som skapar hemkänsla",
    products: [
      { id: 1, name: "Linnekuddar 2-pack", price: "799 kr", category: "Kuddar" },
      { id: 2, name: "Kashmir Pläd", price: "1 899 kr", category: "Plädar" },
      { id: 3, name: "Bomullsgardiner", price: "1 299 kr", category: "Gardiner" },
      { id: 4, name: "Jute Matta", price: "2 499 kr", category: "Mattor" },
      { id: 5, name: "Sammetskuddar", price: "599 kr", category: "Kuddar" },
      { id: 6, name: "Ullpläd Grå", price: "1 499 kr", category: "Plädar" },
      { id: 7, name: "Persisk Matta", price: "4 999 kr", category: "Mattor" },
      { id: 8, name: "Sängkläder Linne", price: "1 799 kr", category: "Sängkläder" },
    ]
  },
  dekoration: {
    title: "Dekoration",
    description: "Personliga detaljer som gör hemmet komplett",
    products: [
      { id: 1, name: "Keramikvas Set", price: "1 299 kr", category: "Vaser" },
      { id: 2, name: "Väggspegel Rund", price: "1 899 kr", category: "Speglar" },
      { id: 3, name: "Ljusstake Mässing", price: "699 kr", category: "Ljusstakar" },
      { id: 4, name: "Konstprint Set", price: "999 kr", category: "Konst" },
      { id: 5, name: "Glasskål Modern", price: "499 kr", category: "Skålar" },
      { id: 6, name: "Skulptur Abstract", price: "1 499 kr", category: "Skulpturer" },
      { id: 7, name: "Fotormar Ek", price: "899 kr", category: "Ramar" },
      { id: 8, name: "Krukväxt Set", price: "799 kr", category: "Växter" },
    ]
  }
};

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const data = category ? categoryData[category as keyof typeof categoryData] : null;

  if (!data) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-serif mb-4">Kategorin hittades inte</h1>
            <Link to="/">
              <Button variant="outline">Tillbaka till startsidan</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-20">
        {/* Breadcrumb */}
        <div className="container mx-auto px-6 mb-8">
          <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">
              Hem
            </Link>
            <span>/</span>
            <span className="text-foreground">{data.title}</span>
          </nav>
        </div>

        {/* Category Header */}
        <div className="container mx-auto px-6 mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-light mb-4 animate-fade-up">
            {data.title}
          </h1>
          <p className="text-muted-foreground font-light max-w-2xl animate-fade-up" style={{ animationDelay: '100ms' }}>
            {data.description}
          </p>
        </div>

        {/* Filter Bar */}
        <div className="container mx-auto px-6 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-border">
            <p className="text-sm text-muted-foreground">
              {data.products.length} produkter
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
              <Button variant="ghost" size="icon">
                <Grid className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {data.products.map((product, index) => (
              <div
                key={product.id}
                className="group cursor-pointer animate-fade-up"
                style={{ animationDelay: `${Math.min(index * 50, 300)}ms` }}
              >
                <div className="relative overflow-hidden bg-muted rounded-sm aspect-square mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-muted to-secondary transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground font-light tracking-wide uppercase">
                    {product.category}
                  </p>
                  <h3 className="font-sans text-base font-normal group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-foreground font-light">
                    {product.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="container mx-auto px-6 mt-12 text-center">
          <Button variant="outline" size="lg" className="font-light tracking-wide">
            VISA FLER PRODUKTER
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CategoryPage;