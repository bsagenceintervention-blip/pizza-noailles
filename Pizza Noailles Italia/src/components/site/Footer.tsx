import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Facebook, Instagram, Music2 } from "lucide-react";
import logoAsset from "@/assets/logo.asset.json";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="flex flex-col items-start gap-3">
          <img
            src={logoAsset.url}
            alt="Logo Pizza Noailles"
            width={72}
            height={72}
            loading="lazy"
            className="h-18 w-18 rounded-full"
          />
          <p className="font-script text-xl text-gold-soft">L'authenticité en une bouchée</p>
          <p className="text-sm text-muted-foreground">
            Pâte faite maison et ingrédients frais, préparés à la main au moment de votre commande.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-xl text-gold">Nous trouver</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              104 Rue de Paris, 60430 Noailles
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <a href="tel:0357298387" className="hover:text-gold">
                03 57 29 83 87
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook Pizza Noailles"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Pizza Noailles"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok Pizza Noailles"
              className="rounded-full border border-border p-2 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
            >
              <Music2 className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-xl text-gold">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="text-muted-foreground hover:text-gold">
                Accueil
              </Link>
            </li>
            <li>
              <Link to="/carte" className="text-muted-foreground hover:text-gold">
                La Carte
              </Link>
            </li>
            <li>
              <Link to="/infos" className="text-muted-foreground hover:text-gold">
                Horaires & Contact
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Espèces, chèques, tickets restaurant & cartes bancaires acceptés.
          </p>
        </div>
      </div>
      <div className="tricolore-bar h-1 w-full" />
      <p className="py-3 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Pizza Noailles — @Pizza Noailles sur les réseaux
      </p>
    </footer>
  );
}
