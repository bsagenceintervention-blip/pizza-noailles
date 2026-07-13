export interface MenuItem {
  name: string;
  price: string;
  description?: string;
}

export const pizzasTomate: MenuItem[] = [
  { name: "Margherita", price: "10,00 €", description: "Base tomate, mozzarella, olives, origan" },
  { name: "Pepperoni", price: "11,00 €", description: "Base tomate, mozzarella, pepperoni" },
  { name: "Regina", price: "11,50 €", description: "Base tomate, mozzarella, jambon, champignons, olives, origan" },
  { name: "Calzone", price: "12,00 €", description: "Base tomate, mozzarella, jambon, œuf" },
  { name: "4 Fromages", price: "12,00 €", description: "Base tomate, mozzarella, emmental râpé, chèvre, gorgonzola" },
  { name: "Bolognaise", price: "12,00 €", description: "Base tomate, mozzarella, viande hachée, cheddar" },
  { name: "Orientale", price: "12,00 €", description: "Base tomate, mozzarella, merguez, poivrons, oignons, œuf" },
  { name: "4 Saisons", price: "12,00 €", description: "Base tomate, mozzarella, jambon, champignons, olives, artichauts" },
  { name: "Al Tonno", price: "12,00 €", description: "Base tomate, mozzarella, thon, olives, œuf" },
  { name: "Texas", price: "12,00 €", description: "Base tomate, mozzarella, viande hachée, poivrons, œuf, sauce barbecue" },
  { name: "Sicilienne", price: "12,00 €", description: "Base tomate, mozzarella, anchois, câpres, olives, origan" },
  { name: "Végétarienne", price: "12,50 €", description: "Base tomate, mozzarella, pommes de terre, champignons, poivrons, oignons, olives, artichauts" },
  { name: "Hamburger", price: "13,00 €", description: "Base tomate, mozzarella, viande hachée, oignons, pommes de terre, cheddar, sauce hamburger" },
  { name: "Chef", price: "13,00 €", description: "Base tomate, mozzarella, chorizo, jambon, poivrons, lardons, merguez, champignons, olives" },
  { name: "Caliente", price: "13,00 €", description: "Base tomate, mozzarella, merguez, chorizo, poivrons, piments jalapeños" },
  { name: "3 Viandes", price: "13,00 €", description: "Base tomate, mozzarella, jambon, viande hachée, poulet, œuf" },
  { name: "Burrata", price: "16,00 €", description: "Base tomate, mozzarella, jambon cru, copeaux de parmesan, roquette, tomates cerises, filet de balsamique, burrata" },
];

export const pizzasCreme: MenuItem[] = [
  { name: "Chicken", price: "11,00 €", description: "Base crème, mozzarella, poulet, pommes de terre, origan" },
  { name: "Calzone Poulet", price: "11,00 €", description: "Base crème, mozzarella, poulet, pommes de terre" },
  { name: "Tartiflette", price: "12,00 €", description: "Base crème, mozzarella, lardons, pommes de terre, oignons, reblochon" },
  { name: "Isarienne", price: "12,00 €", description: "Base crème, mozzarella, jambon, oignons, chèvre, œuf" },
  { name: "Miel", price: "12,50 €", description: "Base crème, mozzarella, chèvre, olives, miel" },
  { name: "Norvégienne", price: "12,50 €", description: "Base crème, mozzarella, saumon, persil" },
  { name: "Alpina", price: "12,50 €", description: "Base crème, mozzarella, jambon cru, pommes de terre, oignons, reblochon" },
  { name: "Kebab", price: "12,50 €", description: "Base crème, mozzarella, kebab, oignons, poivrons, cheddar, sauce kebab" },
  { name: "Calzone Saumon", price: "12,50 €", description: "Base crème, mozzarella, saumon fumé, pommes de terre" },
  { name: "Sheriff", price: "13,00 €", description: "Base crème, mozzarella, viande hachée, pommes de terre, oignons, origan, miel" },
  { name: "Romana", price: "13,00 €", description: "Base crème, mozzarella, jambon cru, reblochon, gorgonzola, œuf, origan" },
  { name: "Tartiflette Poulet", price: "13,00 €", description: "Base crème, mozzarella, poulet, lardons, pommes de terre, oignons, reblochon" },
  { name: "Normande", price: "14,00 €", description: "Base crème, mozzarella, jambon, pommes de terre, camembert" },
  { name: "Raclette", price: "14,00 €", description: "Base crème, mozzarella, pommes de terre, fromage à raclette, jambon cru, jambon blanc" },
  { name: "Burrata Saumon", price: "16,00 €", description: "Base crème, mozzarella, saumon fumé, tomates cerises, roquette, filet de balsamique, burrata" },
];

export const pizzasSpeciales: MenuItem[] = [
  { name: "Indienne", price: "13,00 €", description: "Base curry, mozzarella, poulet, oignons, poivrons, œuf, origan" },
  { name: "Boursin Poulet", price: "14,00 €", description: "Base boursin, mozzarella, poulet, pommes de terre, tomates cerises, roquette, boursin" },
  { name: "B&V Spéciale", price: "14,00 €", description: "Base tomate, mozzarella, jambon, poulet, pommes de terre, poivrons, cheddar" },
  { name: "Boursin Saumon", price: "15,00 €", description: "Base boursin, mozzarella, saumon fumé, pommes de terre, tomates cerises, roquette, boursin" },
  { name: "Truffata", price: "17,00 €", description: "Base crème de truffe, mozzarella, jambon cru, champignons, tomates cerises, roquette, burrata" },
];

export const panizzas: MenuItem[] = [
  { name: "Jambon", price: "8,00 €", description: "Base tomate, mozzarella, jambon blanc" },
  { name: "4 Fromages", price: "8,00 €", description: "Base tomate, mozzarella, emmental râpé, chèvre, gorgonzola" },
  { name: "Chicken", price: "8,00 €", description: "Base crème, mozzarella, poulet, pommes de terre" },
  { name: "Texas", price: "8,50 €", description: "Base tomate, mozzarella, viande hachée, poivrons, œuf, sauce barbecue" },
  { name: "Bolognaise", price: "8,50 €", description: "Base tomate, mozzarella, viande hachée, cheddar" },
  { name: "Raclette", price: "8,50 €", description: "Base crème, mozzarella, jambon, pommes de terre, raclette" },
  { name: "Saumon", price: "8,50 €", description: "Base crème, mozzarella, saumon" },
  { name: "Hamburger", price: "8,50 €", description: "Base crème, mozzarella, viande hachée, oignons, pommes de terre, cheddar, sauce hamburger" },
];

export const boissons: MenuItem[] = [
  { name: "Soda 33 cl", price: "1,50 €" },
  { name: "Eau 50 cl", price: "1,00 €" },
  { name: "Soda bouteille 1,5 L", price: "3,50 €" },
  { name: "Coca-Cola bouteille 1,25 L", price: "3,00 €" },
  { name: "Vin rosé 75 cl", price: "10,00 €" },
  { name: "Vin rouge 75 cl", price: "10,00 €" },
  { name: "Bière 25 cl", price: "2,50 €" },
  { name: "Bière 33 cl", price: "3,50 €" },
  { name: "Café", price: "1,50 €" },
];

export const desserts: MenuItem[] = [
  { name: "Pizza Nutella", price: "8,00 €" },
  { name: "Tiramisu", price: "4,00 €" },
  { name: "Kinder", price: "1,50 €" },
];

export const horaires = [
  { jour: "Lundi", midi: null, soir: null },
  { jour: "Mardi", midi: "11h30 – 14h00", soir: "18h00 – 22h00" },
  { jour: "Mercredi", midi: "11h30 – 14h00", soir: "18h00 – 22h00" },
  { jour: "Jeudi", midi: "11h30 – 14h00", soir: "18h00 – 22h00" },
  { jour: "Vendredi", midi: "11h30 – 14h00", soir: "18h00 – 22h00" },
  { jour: "Samedi", midi: "11h30 – 14h00", soir: "18h00 – 22h00" },
  { jour: "Dimanche", midi: null, soir: "18h00 – 22h00" },
];
