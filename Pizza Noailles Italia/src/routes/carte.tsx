import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { MenuSection } from "@/components/site/MenuSection";
import {
  pizzasTomate,
  pizzasCreme,
  pizzasSpeciales,
  panizzas,
  boissons,
  desserts,
} from "@/data/menu";

export const Route = createFileRoute("/carte")({
  head: () => ({
    meta: [
      { title: "La Carte — Pizza Noailles" },
      {
        name: "description",
        content:
          "Découvrez la carte de Pizza Noailles : pizzas base tomate, base crème fraîche, pizzas spéciales, panizzas, desserts et boissons. Pâte maison et ingrédients frais.",
      },
      { property: "og:title", content: "La Carte — Pizza Noailles" },
      {
        property: "og:description",
        content: "Pizzas base tomate, crème fraîche, spéciales, panizzas, desserts et boissons.",
      },
    ],
  }),
  component: Carte,
});

function Carte() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-12 text-center">
          <p className="font-script text-3xl text-gold-soft">La carte</p>
          <h1 className="mt-1 text-6xl sm:text-7xl">
            Nos <span className="text-gradient-gold">pizzas</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Toutes nos pizzas sont proposées en 31 cm de diamètre et préparées à la main avec
            une pâte faite maison et des ingrédients frais. Suppléments : viande +1,00 €,
            légumes ou œuf +0,50 €.
          </p>
          <div className="mx-auto mt-6 inline-block rounded-md border border-gold/50 px-6 py-3">
            <p className="font-display text-xl tracking-wider text-gold">
              4 pizzas achetées = une bouteille offerte*
            </p>
            <p className="text-xs text-muted-foreground">*Uniquement à emporter</p>
          </div>
        </section>

        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16">
          <MenuSection title="Nos pizzas base tomate" accent="red" items={pizzasTomate} />
          <MenuSection title="Nos pizzas base crème fraîche" items={pizzasCreme} />
          <MenuSection title="Nos pizzas spéciales" accent="green" items={pizzasSpeciales} />
          <MenuSection title="Nos panizzas" accent="red" items={panizzas} />

          <div className="grid gap-8 md:grid-cols-2">
            <MenuSection title="Nos boissons" items={boissons} columns={1} />
            <div className="flex flex-col gap-8">
              <MenuSection title="Nos desserts" accent="green" items={desserts} columns={1} />
              <section className="card-slate border-gold/40 p-6 sm:p-8">
                <h2 className="text-3xl text-gold">Menu enfant — 8,00 €</h2>
                <div className="tricolore-bar my-3 h-0.5 w-24 rounded-full" />
                <p className="text-muted-foreground">
                  Pizza fromage ou pizza jambon-fromage
                  <br />+ jus de fruit 20 cl + 1 Kinder
                </p>
              </section>
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Moyens de paiement : espèces, chèques, tickets restaurant, cartes bancaires
            (uniquement à emporter). En période de forte affluence, le délai de livraison peut
            être légèrement prolongé — merci de votre compréhension.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
