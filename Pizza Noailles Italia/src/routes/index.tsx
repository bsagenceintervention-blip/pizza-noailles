import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Bike, ShoppingBag, Clock, Star, Gift, BadgePercent } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { horaires } from "@/data/menu";
import logoAsset from "@/assets/logo.asset.json";
import heroPizza from "@/assets/hero-pizza.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pizza Noailles — Pizzeria artisanale à Noailles (60)" },
      {
        name: "description",
        content:
          "Pizzas artisanales cuites avec passion : pâte maison, ingrédients frais. Sur place, à emporter ou en livraison gratuite dès 25 € autour de Noailles.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <img
            src={heroPizza}
            alt="Pizza margherita artisanale sur ardoise noire"
            width={1536}
            height={1024}
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:py-32">
            <img
              src={logoAsset.url}
              alt="Logo Pizza Noailles"
              width={160}
              height={160}
              className="h-36 w-36 rounded-full shadow-[var(--shadow-glow)] sm:h-40 sm:w-40"
            />
            <p className="mt-6 font-script text-2xl text-gold-soft sm:text-3xl">
              L'authenticité en une bouchée
            </p>
            <h1 className="mt-2 text-6xl leading-none sm:text-8xl">
              <span className="text-foreground">PIZZA </span>
              <span className="text-italy-green">NO</span>
              <span className="text-cream">AIL</span>
              <span className="text-italy-red">LES</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Pâte faite maison, ingrédients frais et recettes traditionnelles italiennes,
              préparées à la main au cœur de Noailles.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/carte"
                className="rounded-md bg-primary px-8 py-3 font-display text-xl tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
              >
                Voir la carte
              </Link>
              <a
                href="tel:0357298387"
                className="flex items-center gap-2 rounded-md border border-gold px-8 py-3 font-display text-xl tracking-widest text-gold transition-colors hover:bg-gold/10"
              >
                <Phone className="h-5 w-5" />
                Commander
              </a>
            </div>
          </div>
        </section>

        {/* Sur place / à emporter / livraison */}
        <section className="mx-auto grid max-w-6xl gap-4 px-4 py-12 sm:grid-cols-3">
          <div className="card-slate flex flex-col items-center gap-2 p-6 text-center">
            <ShoppingBag className="h-8 w-8 text-gold" />
            <h2 className="text-2xl">Sur place & à emporter</h2>
            <p className="text-sm text-muted-foreground">
              4 pizzas achetées = une bouteille offerte, uniquement à emporter.
            </p>
          </div>
          <div className="card-slate flex flex-col items-center gap-2 p-6 text-center">
            <Bike className="h-8 w-8 text-italy-green" />
            <h2 className="text-2xl">Livraison gratuite</h2>
            <p className="text-sm text-muted-foreground">
              À partir de 25 € de commande, dans un rayon de 10 km autour de Noailles.
              Également disponible sur Uber Eats.
            </p>
          </div>
          <div className="card-slate flex flex-col items-center gap-2 p-6 text-center">
            <Star className="h-8 w-8 text-italy-red" />
            <h2 className="text-2xl">Carte de fidélité</h2>
            <p className="text-sm text-muted-foreground">
              Demandez votre carte de fidélité et soyez récompensé à chaque commande.
            </p>
          </div>
        </section>

        {/* Promos */}
        <section className="mx-auto max-w-6xl px-4 pb-12">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card-slate relative overflow-hidden p-8">
              <BadgePercent className="absolute -right-4 -top-4 h-28 w-28 text-gold/10" />
              <p className="font-script text-2xl text-italy-red">Promotion</p>
              <h2 className="mt-1 text-4xl text-gold">Toutes les pizzas à 10 €</h2>
              <p className="mt-2 text-muted-foreground">
                Le mercredi soir et tous les midis, uniquement à emporter.
              </p>
            </div>
            <div className="card-slate relative overflow-hidden p-8">
              <Gift className="absolute -right-4 -top-4 h-28 w-28 text-gold/10" />
              <p className="font-script text-2xl text-italy-green">Chaque mois</p>
              <h2 className="mt-1 text-4xl text-gold">La pizza du mois</h2>
              <p className="mt-2 text-muted-foreground">
                Une nouvelle pizza créée chaque mois — à découvrir sur nos réseaux sociaux
                @Pizza Noailles.
              </p>
            </div>
          </div>
        </section>

        {/* Horaires */}
        <section className="mx-auto max-w-3xl px-4 pb-16">
          <div className="card-slate p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <Clock className="h-7 w-7 text-gold" />
              <h2 className="text-4xl">Nos horaires</h2>
            </div>
            <ul className="divide-y divide-border">
              {horaires.map((h) => (
                <li key={h.jour} className="flex items-center justify-between py-2.5">
                  <span className="font-display text-lg tracking-wider">{h.jour}</span>
                  {h.midi || h.soir ? (
                    <span className="text-sm text-gold-soft">
                      {[h.midi, h.soir].filter(Boolean).join("  •  ")}
                    </span>
                  ) : (
                    <span className="font-display text-sm tracking-widest text-italy-red">
                      Fermé
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-6 text-center">
              <Link
                to="/infos"
                className="font-display text-lg tracking-widest text-gold underline-offset-4 hover:underline"
              >
                Adresse & contact →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
