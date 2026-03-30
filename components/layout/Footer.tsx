import { FaFutbol, FaFacebook, FaTwitter, FaInstagram, FaCreditCard, FaTruck, FaShieldAlt, FaHeadset } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-card border-t border-border mt-16">
      {/* Features */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="flex items-start space-x-4">
            <FaTruck className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Livraison rapide</h3>
              <p className="text-muted-foreground text-sm">Expédition sous 24-48h en France et Europe.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <FaCreditCard className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Paiement sécurisé</h3>
              <p className="text-muted-foreground text-sm">CB, PayPal, Apple Pay, 3D Secure.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <FaShieldAlt className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Garantie satisfaction</h3>
              <p className="text-muted-foreground text-sm">Retours gratuits sous 30 jours.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <FaHeadset className="text-primary h-8 w-8 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg mb-1">Support client</h3>
              <p className="text-muted-foreground text-sm">Assistance 7j/7 par chat et email.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <FaFutbol className="text-primary h-6 w-6" />
              <span className="text-2xl font-bold">MLK<span className="text-primary">goal</span></span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Spécialiste des maillots de football latino‑américains. Authenticité, qualité et passion du sport.
            </p>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors">
                <FaFacebook className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary transition-colors">
                <FaTwitter className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors">
                <FaInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Catalogue</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/catalog?country=BR" className="text-muted-foreground hover:text-primary transition-colors">Brésil</a></li>
              <li><a href="/catalog?country=AR" className="text-muted-foreground hover:text-primary transition-colors">Argentine</a></li>
              <li><a href="/catalog?country=CO" className="text-muted-foreground hover:text-primary transition-colors">Colombie</a></li>
              <li><a href="/catalog?country=MX" className="text-muted-foreground hover:text-primary transition-colors">Mexique</a></li>
              <li><a href="/catalog?country=UY" className="text-muted-foreground hover:text-primary transition-colors">Uruguay</a></li>
              <li><a href="/catalog?country=CL" className="text-muted-foreground hover:text-primary transition-colors">Chili</a></li>
              <li><a href="/catalog?country=PE" className="text-muted-foreground hover:text-primary transition-colors">Pérou</a></li>
              <li><a href="/catalog?country=EC" className="text-muted-foreground hover:text-primary transition-colors">Équateur</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Informations</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="text-muted-foreground hover:text-primary transition-colors">À propos</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="/shipping" className="text-muted-foreground hover:text-primary transition-colors">Livraison & retours</a></li>
              <li><a href="/size-guide" className="text-muted-foreground hover:text-primary transition-colors">Guide des tailles</a></li>
              <li><a href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</a></li>
              <li><a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Confidentialité</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Newsletter</h3>
            <p className="text-muted-foreground text-sm mb-4">
              Recevez nos offres exclusives et les nouveautés en avant‑première.
            </p>
            <form className="space-y-2">
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-3 py-2 bg-secondary/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground font-medium py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                S&apos;abonner
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} MLKgoal. Tous droits réservés. | Site développé avec Next.js 16 et déployé sur Vercel.</p>
          <p className="mt-2">Les maillots présentés sont des mockups. Ce site est une démonstration e‑commerce.</p>
        </div>
      </div>
    </footer>
  );
}