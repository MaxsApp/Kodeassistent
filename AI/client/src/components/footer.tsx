import { Code, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Code className="text-white" size={16} />
              </div>
              <h3 className="text-xl font-bold" data-testid="text-footer-title">
                KodeAssistent
              </h3>
            </div>
            <p className="text-gray-300 mb-4 max-w-md" data-testid="text-footer-description">
              Din AI-drevne programmering assistent som forstår norsk og hjelper deg med 
              å finne, forstå og implementere kode for dine prosjekter.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                data-testid="link-github"
              >
                <Github size={20} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                data-testid="link-twitter"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Produktet</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-features">
                  Funksjoner
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-pricing">
                  Prising
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-api">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-documentation">
                  Dokumentasjon
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-help">
                  Hjelp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-contact">
                  Kontakt oss
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-status">
                  Status
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="link-privacy">
                  Personvern
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p data-testid="text-copyright">
            &copy; 2024 KodeAssistent. Alle rettigheter forbeholdt.
          </p>
        </div>
      </div>
    </footer>
  );
}
