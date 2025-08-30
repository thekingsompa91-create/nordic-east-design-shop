import { Link } from "react-router-dom";
import vasesImage from "@/assets/category-vases.jpg";
import lightingImage from "@/assets/category-lighting.jpg";
import textilesImage from "@/assets/category-textiles.jpg";
import furnitureImage from "@/assets/category-furniture.jpg";

const categories = [
  {
    title: "Möbler",
    description: "Tidlösa designmöbler",
    image: furnitureImage,
    count: "240+ produkter",
    slug: "mobler"
  },
  {
    title: "Belysning",
    description: "Skapa rätt stämning",
    image: lightingImage,
    count: "180+ produkter",
    slug: "belysning"
  },
  {
    title: "Textilier",
    description: "Mjuka accenter",
    image: textilesImage,
    count: "320+ produkter",
    slug: "textilier"
  },
  {
    title: "Dekoration",
    description: "Personlig touch",
    image: vasesImage,
    count: "150+ produkter",
    slug: "dekoration"
  }
];

const Categories = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4">
            Utforska Våra Kategorier
          </h2>
          <p className="text-muted-foreground font-light max-w-2xl mx-auto">
            Låt dig inspireras av vårt noggrant utvalda sortiment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link
              to={`/kategori/${category.slug}`}
              key={category.title}
              className="group cursor-pointer animate-fade-up block"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-sm bg-muted aspect-square">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sm font-light opacity-90">{category.count}</p>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-xl font-normal group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                <p className="text-sm text-muted-foreground font-light mt-1">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;