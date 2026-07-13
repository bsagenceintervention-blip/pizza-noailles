import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Bike, ShoppingBag } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { horaires } from "@/data/menu";

export const Route = createFileRoute("/infos")({
  head: () => ({
    meta: [
      { title: "Horaires & Contact — Pizza Noailles" },
      {
        name: "description",
        content:
          "Pizza Noailles, 104 Rue de Paris à Noailles (60430). Ouvert du mardi au dimanche. Commandez au 03 57 29 83 87 — à emporter ou en livraison.",
      },
      { property: "og:title", content: "Horaires & Contact — Pizza Noailles" },
      {
        property: "og:description",
        content: "104 Rue de Paris, 60430 Noailles — ☎ 03 57 29 83 87. À emporter ou en livraison.",
      },
    ],
  }),
  component: Infos,
});

function Infos() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-12 text-center">
          <p className="font-script text-3xl text-gold-soft">Nos</p>
          <h1 className="mt-1 text-6xl sm:text-7xl">
            <span className="text-gradient-gold">Horaires</span>
          </h1>
        </section>

        <div className="mx-auto grid max-w-5xl gap-8 px-4 pb-16 md:grid-cols-5">
          {/* Horaires */}
          <section className="card-slate p-6 sm:p-8 md:col-span-3">
            <div className="mb-6 flex items-center gap-3">
              <Clock className="h-7 w-7 text-gold" />
              <h2 className="text-3xl">Ouverture</h2>
            </div>
            <ul className="divide-y divide-border">
              {horaires.map((h) => (
                <li key={h.jour} className="flex items-center justify-between py-3">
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
          </section>

          {/* Contact */}
          <div className="flex flex-col gap-6 md:col-span-2">
            <section className="card-slate p-6 sm:p-8">
              <h2 className="mb-4 text-3xl">Contact</h2>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>
                    104 Rue de Paris
                    <br />
                    60430 Noailles
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-gold" />
                  <a href="tel:0357298387" className="font-display text-xl tracking-wider text-gold">
                    03 57 29 83 87
                  </a>
                </li>
              </ul>
            </section>

            <section className="card-slate p-6 sm:p-8">
              <h2 className="mb-4 text-3xl">À emporter ou en livraison</h2>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <ShoppingBag className="mt-0.5 h-5 w-5 shrink-0 text-italy-green" />
                  Sur place et à emporter — 4 pizzas achetées, une bouteille offerte (à emporter).
                </li>
                <li className="flex items-start gap-3">
                  <Bike className="mt-0.5 h-5 w-5 shrink-0 text-italy-red" />
                  Livraison gratuite à partir de 25 € dans un rayon de 10 km autour de Noailles,
                  et sur Uber Eats.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
