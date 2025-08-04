import { useState } from "react";
import { Code, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Code className="text-white" size={16} />
            </div>
            <h1 className="text-xl font-bold text-gray-900" data-testid="text-app-title">
              KodeAssistent
            </h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a 
              href="#" 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              data-testid="link-nav-home"
            >
              Hjem
            </a>
            <a 
              href="#" 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              data-testid="link-nav-examples"
            >
              Eksempler
            </a>
            <a 
              href="#" 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              data-testid="link-nav-docs"
            >
              Dokumentasjon
            </a>
            <a 
              href="#" 
              className="text-gray-600 hover:text-blue-600 transition-colors"
              data-testid="link-nav-contact"
            >
              Kontakt
            </a>
          </nav>
          
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-2">
              <a 
                href="#" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                data-testid="link-mobile-home"
              >
                Hjem
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                data-testid="link-mobile-examples"
              >
                Eksempler
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                data-testid="link-mobile-docs"
              >
                Dokumentasjon
              </a>
              <a 
                href="#" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                data-testid="link-mobile-contact"
              >
                Kontakt
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
