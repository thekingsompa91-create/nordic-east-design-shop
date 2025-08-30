import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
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
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Nyheter
                </a>
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Möbler
                </a>
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Belysning
                </a>
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Textilier
                </a>
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Dekoration
                </a>
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Varumärken
                </a>
                <a href="#" className="text-lg font-light hover:text-accent transition-colors">
                  Rea
                </a>
              </nav>
            </SheetContent>
          </Sheet>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              NYHETER
            </a>
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              MÖBLER
            </a>
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              BELYSNING
            </a>
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              TEXTILIER
            </a>
          </nav>

          {/* Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <Logo />
          </div>

          {/* Desktop Navigation Right */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              DEKORATION
            </a>
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              VARUMÄRKEN
            </a>
            <a href="#" className="text-sm font-light tracking-wide hover:text-accent transition-colors">
              REA
            </a>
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