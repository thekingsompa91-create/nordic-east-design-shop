import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import Logo from "@/components/Logo";

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border/50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="hover:bg-secondary">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-background">
              <nav className="flex flex-col space-y-6 mt-8">
                <Link to="/" className="text-lg font-light hover:text-accent transition-colors">
                  Nyheter
                </Link>
                <Link to="/kategori/mobler" className="text-lg font-light hover:text-accent transition-colors">
                  Möbler
                </Link>
                <Link to="/kategori/belysning" className="text-lg font-light hover:text-accent transition-colors">
                  Belysning
                </Link>
                <Link to="/kategori/textilier" className="text-lg font-light hover:text-accent transition-colors">
                  Textilier
                </Link>
                <Link to="/kategori/dekoration" className="text-lg font-light hover:text-accent transition-colors">
                  Dekoration
                </Link>
                <Link to="/" className="text-lg font-light hover:text-accent transition-colors">
                  Varumärken
                </Link>
                <Link to="/" className="text-lg font-light hover:text-accent transition-colors">
                  Rea
                </Link>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              NYHETER
            </Link>
            <Link to="/kategori/mobler" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              MÖBLER
            </Link>
            <Link to="/kategori/belysning" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              BELYSNING
            </Link>
            <Link to="/kategori/textilier" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              TEXTILIER
            </Link>
          </nav>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
            <Logo />
          </Link>

          {/* Desktop Navigation Right */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/kategori/dekoration" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              DEKORATION
            </Link>
            <Link to="/" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              VARUMÄRKEN
            </Link>
            <Link to="/" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              REA
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="icon" className="hover:bg-secondary">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-secondary">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:bg-secondary relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;