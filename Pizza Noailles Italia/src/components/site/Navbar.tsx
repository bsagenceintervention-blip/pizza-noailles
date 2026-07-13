import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logoAsset from "@/assets/logo.asset.json";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/carte", label: "La Carte" },
  { to: "/infos", label: "Horaires & Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="tricolore-bar h-1 w-full" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={logoAsset.url}
            alt="Logo Pizza Noailles"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full"
          />
          <div className="leading-tight">
            <span className="font-display text-xl tracking-wider text-gold">PIZZA NOAILLES</span>
            <p className="font-script text-sm text-muted-foreground">L'authenticité en une bouchée</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-display text-lg tracking-widest text-foreground transition-colors hover:text-gold [&.active]:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:0357298387"
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 font-display text-lg tracking-wider text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Phone className="h-4 w-4" />
            03 57 29 83 87
          </a>
        </nav>

        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 pb-4 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 font-display text-xl tracking-widest text-foreground hover:bg-secondary [&.active]:text-gold"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="tel:0357298387"
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 font-display text-lg tracking-wider text-primary-foreground"
          >
            <Phone className="h-4 w-4" />
            03 57 29 83 87
          </a>
        </nav>
      )}
    </header>
  );
}
