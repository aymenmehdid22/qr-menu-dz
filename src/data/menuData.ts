import { FoodItem } from '@/contexts/CartContext';

// ── Replace these with Alpha Twister's actual photos ──────────
// For now reuse whatever images you have or use a placeholder URL
import twisteImg     from '@/assets/food/zinger-burger.webp';
import platImg       from '@/assets/food/double-decker.webp';
import gratinImg     from '@/assets/food/loaded-fries.webp';
import tendersImg    from '@/assets/food/chicken-tikka.webp';
import crepeImg      from '@/assets/food/bbq-chicken.webp';
import gaufreImg     from '@/assets/food/beef-burger.webp';
import dessertImg    from '@/assets/food/chicken-biryani.webp';
import jusImg        from '@/assets/food/chicken-fajita.webp';
import milkshakeImg  from '@/assets/food/pepperoni-pizza.webp';
import coffeeImg     from '@/assets/food/chicken-karahi.webp';

export const menuData: FoodItem[] = [

  // ── TWISTER M ────────────────────────────────────────────────
  {
    id: 'twister-m-1',
    name: 'Twister M — Chicken',
    description: 'Wrap taille M au poulet grillé, sauce maison, salade fraîche.',
    price: 400,
    image: twisteImg,
    category: 'Twister M',
  },
  {
    id: 'twister-m-2',
    name: 'Twister M — Viande Hachée',
    description: 'Wrap taille M à la viande hachée assaisonnée, sauce maison.',
    price: 400,
    image: twisteImg,
    category: 'Twister M',
  },
  {
    id: 'twister-m-3',
    name: 'Twister M — Crispy',
    description: 'Wrap taille M au poulet crispy croustillant, sauce ranch.',
    price: 450,
    image: twisteImg,
    category: 'Twister M',
  },
  {
    id: 'twister-m-4',
    name: 'Twister M — Chicken Mix',
    description: 'Wrap taille M au mélange de poulet grillé et crispy.',
    price: 450,
    image: twisteImg,
    category: 'Twister M',
  },
  {
    id: 'twister-m-5',
    name: 'Twister M — Mix',
    description: 'Wrap taille M au mélange poulet & viande hachée, double sauce.',
    price: 500,
    image: twisteImg,
    category: 'Twister M',
  },
  {
    id: 'twister-m-6',
    name: 'Twister M — 3 Fromages',
    description: 'Wrap taille M garni de trois fromages fondants et sauce spéciale.',
    price: 600,
    image: twisteImg,
    category: 'Twister M',
  },

  // ── TWISTER L ────────────────────────────────────────────────
  {
    id: 'twister-l-1',
    name: 'Twister L — Chicken',
    description: 'Grand wrap au poulet grillé, sauce maison, crudités.',
    price: 600,
    image: twisteImg,
    category: 'Twister L',
  },
  {
    id: 'twister-l-2',
    name: 'Twister L — Viande Hachée',
    description: 'Grand wrap à la viande hachée généreuse, sauce maison.',
    price: 650,
    image: twisteImg,
    category: 'Twister L',
  },
  {
    id: 'twister-l-3',
    name: 'Twister L — Crispy',
    description: 'Grand wrap au poulet crispy bien croustillant, sauce ranch.',
    price: 650,
    image: twisteImg,
    category: 'Twister L',
  },
  {
    id: 'twister-l-4',
    name: 'Twister L — Chicken Mix',
    description: 'Grand wrap au mélange poulet grillé et crispy, double garniture.',
    price: 650,
    image: twisteImg,
    category: 'Twister L',
  },
  {
    id: 'twister-l-5',
    name: 'Twister L — Mix',
    description: 'Grand wrap au mélange poulet & viande hachée, sauce double.',
    price: 700,
    image: twisteImg,
    category: 'Twister L',
  },

  // ── PLAT TWISTER ─────────────────────────────────────────────
  {
    id: 'plat-1',
    name: 'Plat Twister M',
    description: 'Twister M servi en plat avec frites et sauce au choix.',
    price: 700,
    image: platImg,
    category: 'Plat Twister',
  },
  {
    id: 'plat-2',
    name: 'Plat Twister L',
    description: 'Twister L servi en plat avec frites et sauce au choix.',
    price: 850,
    image: platImg,
    category: 'Plat Twister',
  },
  {
    id: 'plat-3',
    name: 'Plat Twister XL',
    description: 'Formule XL généreuse : Twister L, grande portion de frites, boisson.',
    price: 1400,
    image: platImg,
    category: 'Plat Twister',
  },

  // ── GRATIN ───────────────────────────────────────────────────
  {
    id: 'gratin-1',
    name: 'Gratin — Chicken',
    description: 'Gratin de pâtes au poulet grillé, sauce béchamel dorée au four.',
    price: 600,
    image: gratinImg,
    category: 'Gratin',
  },
  {
    id: 'gratin-2',
    name: 'Gratin — Viande Hachée',
    description: 'Gratin de pâtes à la viande hachée, sauce béchamel gratinée.',
    price: 650,
    image: gratinImg,
    category: 'Gratin',
  },
  {
    id: 'gratin-3',
    name: 'Gratin — Crispy',
    description: 'Gratin de pâtes au poulet crispy, sauce béchamel dorée.',
    price: 650,
    image: gratinImg,
    category: 'Gratin',
  },
  {
    id: 'gratin-4',
    name: 'Gratin — Chicken Mix',
    description: 'Gratin de pâtes au mélange poulet grillé et crispy, béchamel.',
    price: 700,
    image: gratinImg,
    category: 'Gratin',
  },
  {
    id: 'gratin-5',
    name: 'Gratin — Mix',
    description: 'Gratin de pâtes au mélange poulet & viande hachée, fromage gratiné.',
    price: 700,
    image: gratinImg,
    category: 'Gratin',
  },

  // ── CHICKEN TENDERS ──────────────────────────────────────────
  {
    id: 'tenders-1',
    name: 'Chicken Tenders — Box 3 Pièces',
    description: 'Trois filets de poulet crispy maison, sauce dip au choix.',
    price: 550,
    image: tendersImg,
    category: 'Chicken Tenders',
  },
  {
    id: 'tenders-2',
    name: 'Chicken Tenders — Box 6 Pièces',
    description: 'Six filets de poulet crispy maison, deux sauces dip au choix.',
    price: 950,
    image: tendersImg,
    category: 'Chicken Tenders',
  },
  {
    id: 'tenders-3',
    name: 'Chicken Tenders — Box 9 Pièces',
    description: 'Neuf filets de poulet crispy maison, idéal à partager.',
    price: 1200,
    image: tendersImg,
    category: 'Chicken Tenders',
  },

  // ── CRÊPES ───────────────────────────────────────────────────
  {
    id: 'crepe-1',
    name: 'Crêpe Chocolat',
    description: 'Crêpe fine garnie de sauce chocolat fondante.',
    price: 350,
    image: crepeImg,
    category: 'Crêpes',
  },
  {
    id: 'crepe-2',
    name: 'Crêpe Banane',
    description: 'Crêpe fine à la banane fraîche et caramel.',
    price: 400,
    image: crepeImg,
    category: 'Crêpes',
  },
  {
    id: 'crepe-3',
    name: 'Crêpe Ananas',
    description: 'Crêpe fine à l\'ananas frais et coulis tropical.',
    price: 450,
    image: crepeImg,
    category: 'Crêpes',
  },
  {
    id: 'crepe-4',
    name: 'Crêpe Fraise',
    description: 'Crêpe fine aux fraises fraîches et chantilly.',
    price: 450,
    image: crepeImg,
    category: 'Crêpes',
  },
  {
    id: 'crepe-5',
    name: 'Crêpe 3 Fruits',
    description: 'Crêpe fine garnie d\'un trio de fruits frais de saison.',
    price: 500,
    image: crepeImg,
    category: 'Crêpes',
  },
  {
    id: 'crepe-6',
    name: 'Crêpe Lotus',
    description: 'Crêpe fine à la pâte Lotus Biscoff, sauce caramel.',
    price: 550,
    image: crepeImg,
    category: 'Crêpes',
  },
  {
    id: 'crepe-7',
    name: 'Crêpe Pistache',
    description: 'Crêpe fine à la crème de pistache et éclats croquants.',
    price: 600,
    image: crepeImg,
    category: 'Crêpes',
  },

  // ── GAUFRES / PANCAKES ───────────────────────────────────────
  {
    id: 'gaufre-1',
    name: 'Gaufre/Pancake Miel',
    description: 'Gaufre ou pancake moelleux nappé de miel doré.',
    price: 300,
    image: gaufreImg,
    category: 'Gaufres & Pancakes',
  },
  {
    id: 'gaufre-2',
    name: 'Gaufre/Pancake Chocolat',
    description: 'Gaufre ou pancake avec sauce chocolat généreuse.',
    price: 350,
    image: gaufreImg,
    category: 'Gaufres & Pancakes',
  },
  {
    id: 'gaufre-3',
    name: 'Gaufre/Pancake Banane',
    description: 'Gaufre ou pancake à la banane et caramel beurre salé.',
    price: 400,
    image: gaufreImg,
    category: 'Gaufres & Pancakes',
  },
  {
    id: 'gaufre-4',
    name: 'Gaufre/Pancake Fraise',
    description: 'Gaufre ou pancake aux fraises fraîches et coulis.',
    price: 450,
    image: gaufreImg,
    category: 'Gaufres & Pancakes',
  },
  {
    id: 'gaufre-5',
    name: 'Gaufre/Pancake Lotus',
    description: 'Gaufre ou pancake à la pâte Lotus Biscoff fondante.',
    price: 550,
    image: gaufreImg,
    category: 'Gaufres & Pancakes',
  },
  {
    id: 'gaufre-6',
    name: 'Gaufre/Pancake Pistache',
    description: 'Gaufre ou pancake à la crème pistache et éclats de noisette.',
    price: 600,
    image: gaufreImg,
    category: 'Gaufres & Pancakes',
  },

  // ── DESSERTS ─────────────────────────────────────────────────
  {
    id: 'dessert-1',
    name: 'Tiramisu',
    description: 'Tiramisu maison au mascarpone, cacao et biscuits imbibés.',
    price: 300,
    image: dessertImg,
    category: 'Desserts',
  },
  {
    id: 'dessert-2',
    name: 'Cheesecake Choco',
    description: 'Cheesecake crémeux au chocolat sur base biscuitée.',
    price: 350,
    image: dessertImg,
    category: 'Desserts',
  },
  {
    id: 'dessert-3',
    name: 'Cheesecake Lotus',
    description: 'Cheesecake crémeux à la pâte Lotus, base Biscoff croustillante.',
    price: 400,
    image: dessertImg,
    category: 'Desserts',
  },
  {
    id: 'dessert-4',
    name: 'Cheesecake du Jour',
    description: 'Cheesecake du moment selon l\'inspiration du chef.',
    price: 400,
    image: dessertImg,
    category: 'Desserts',
  },

  // ── JUS PRESSÉ ───────────────────────────────────────────────
  {
    id: 'jus-1',
    name: 'Jus Pressé Citron',
    description: 'Jus de citron frais pressé, légèrement sucré.',
    price: 300,
    image: jusImg,
    category: 'Jus Pressé',
  },
  {
    id: 'jus-2',
    name: 'Jus Pressé Orange',
    description: 'Jus d\'orange frais pressé, vitaminé et naturel.',
    price: 300,
    image: jusImg,
    category: 'Jus Pressé',
  },
  {
    id: 'jus-3',
    name: 'Jus Pressé Banane',
    description: 'Jus de banane mixé, onctueux et naturellement sucré.',
    price: 350,
    image: jusImg,
    category: 'Jus Pressé',
  },
  {
    id: 'jus-4',
    name: 'Jus Pressé Fraise',
    description: 'Jus de fraises fraîches pressé, saveur intense.',
    price: 350,
    image: jusImg,
    category: 'Jus Pressé',
  },
  {
    id: 'jus-5',
    name: 'Mojito',
    description: 'Mojito sans alcool : menthe fraîche, citron, sucre, eau pétillante.',
    price: 350,
    image: jusImg,
    category: 'Jus Pressé',
  },
  {
    id: 'jus-6',
    name: 'Mojito Blue',
    description: 'Mojito bleu sans alcool, sirop blue curaçao, menthe et citron.',
    price: 400,
    image: jusImg,
    category: 'Jus Pressé',
  },
  {
    id: 'jus-7',
    name: 'Cocktail de Jus',
    description: 'Mélange maison de jus de fruits frais de saison.',
    price: 450,
    image: jusImg,
    category: 'Jus Pressé',
  },

  // ── MILKSHAKES ───────────────────────────────────────────────
  {
    id: 'shake-1',
    name: 'Milkshake Vanille',
    description: 'Milkshake crémeux à la vanille pure, servi bien frais.',
    price: 350,
    image: milkshakeImg,
    category: 'Milkshakes',
  },
  {
    id: 'shake-2',
    name: 'Milkshake Banane',
    description: 'Milkshake à la banane fraîche, épais et onctueux.',
    price: 400,
    image: milkshakeImg,
    category: 'Milkshakes',
  },
  {
    id: 'shake-3',
    name: 'Milkshake Chocolat',
    description: 'Milkshake au chocolat intense, chantilly maison sur le dessus.',
    price: 400,
    image: milkshakeImg,
    category: 'Milkshakes',
  },
  {
    id: 'shake-4',
    name: 'Milkshake Choco Banane',
    description: 'Alliance parfaite chocolat et banane dans un shake épais.',
    price: 500,
    image: milkshakeImg,
    category: 'Milkshakes',
  },
  {
    id: 'shake-5',
    name: 'Milkshake Alpha',
    description: 'Le shake signature Alpha Twister — recette secrète maison.',
    price: 600,
    image: milkshakeImg,
    category: 'Milkshakes',
  },

  // ── COFFEE ───────────────────────────────────────────────────
  {
    id: 'coffee-1',
    name: 'Café au Lait',
    description: 'Espresso doux mélangé à du lait chaud mousseux.',
    price: 150,
    image: coffeeImg,
    category: 'Coffee',
  },
  {
    id: 'coffee-2',
    name: 'Cappuccino',
    description: 'Espresso, lait vapeur et mousse de lait onctueuse.',
    price: 150,
    image: coffeeImg,
    category: 'Coffee',
  },
  {
    id: 'coffee-3',
    name: 'Lait Choco',
    description: 'Lait chaud au chocolat fondant, réconfortant et doux.',
    price: 250,
    image: coffeeImg,
    category: 'Coffee',
  },
  {
    id: 'coffee-4',
    name: 'Ice Coffee',
    description: 'Café frappé sur glace, légèrement sucré, parfait en été.',
    price: 250,
    image: coffeeImg,
    category: 'Coffee',
  },
];

// ── Categories ────────────────────────────────────────────────
export const categories = [
  'Twister M',
  'Twister L',
  'Plat Twister',
  'Gratin',
  'Chicken Tenders',
  'Crêpes',
  'Gaufres & Pancakes',
  'Desserts',
  'Jus Pressé',
  'Milkshakes',
  'Coffee',
];

// ── Featured — one highlight per section ─────────────────────
export const featuredItems = menuData.filter((item) =>
  ['twister-l-5', 'plat-3', 'tenders-2', 'shake-5'].includes(item.id)
);