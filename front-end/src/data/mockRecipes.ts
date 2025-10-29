import { Recipe } from '../types/recipe';

export const mockRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Spaghetti Carbonara',
    description: 'Un classique italien crémeux avec des œufs, du pecorino et du guanciale',
    region: 'Italie',
    type: 'plat',
    diets: [],
    ingredients: ['400g spaghetti', '200g guanciale', '4 œufs', '100g pecorino romano', 'Poivre noir', 'Sel'],
    instructions: [
      'Faire bouillir de l\'eau salée et cuire les spaghetti al dente',
      'Couper le guanciale en lardons et les faire revenir jusqu\'à ce qu\'ils soient croustillants',
      'Battre les œufs avec le pecorino râpé',
      'Égoutter les pâtes en gardant un peu d\'eau de cuisson',
      'Mélanger les pâtes avec le guanciale, retirer du feu et ajouter le mélange œufs-fromage',
      'Remuer rapidement et ajouter de l\'eau de cuisson si nécessaire',
      'Servir immédiatement avec du poivre noir'
    ],
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    image: 'https://images.unsplash.com/photo-1739417083034-4e9118f487be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGFzdGElMjBkaXNofGVufDF8fHx8MTc2MTYzOTY2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chef Marco'
  },
  {
    id: '2',
    name: 'Crème Brûlée',
    description: 'Dessert français élégant avec une crème vanillée et un caramel craquant',
    region: 'France',
    type: 'dessert',
    diets: ['sans gluten'],
    ingredients: ['500ml crème liquide', '6 jaunes d\'œufs', '100g sucre', '1 gousse de vanille', 'Sucre pour caraméliser'],
    instructions: [
      'Préchauffer le four à 150°C',
      'Faire chauffer la crème avec la vanille fendue',
      'Battre les jaunes d\'œufs avec le sucre',
      'Verser la crème chaude sur les œufs en mélangeant',
      'Filtrer et verser dans des ramequins',
      'Cuire au bain-marie pendant 40 minutes',
      'Laisser refroidir puis réfrigérer',
      'Saupoudrer de sucre et caraméliser au chalumeau'
    ],
    prepTime: 20,
    cookTime: 40,
    servings: 6,
    image: 'https://images.unsplash.com/photo-1589091637765-cbd0eff73a44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBkZXNzZXJ0fGVufDF8fHx8MTc2MTcxNzcwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chef Pierre'
  },
  {
    id: '3',
    name: 'Sushi Maki',
    description: 'Rouleaux de sushi japonais traditionnels avec poisson frais et riz vinaigré',
    region: 'Japon',
    type: 'entrée',
    diets: ['sans gluten', 'sans lactose'],
    ingredients: ['300g riz à sushi', 'Feuilles de nori', '200g saumon frais', '1 concombre', '1 avocat', 'Vinaigre de riz', 'Sauce soja', 'Wasabi', 'Gingembre mariné'],
    instructions: [
      'Cuire le riz et le mélanger avec le vinaigre de riz',
      'Laisser refroidir le riz',
      'Placer une feuille de nori sur un tapis de bambou',
      'Étaler le riz sur le nori en laissant une bordure',
      'Disposer les garnitures au centre',
      'Rouler fermement à l\'aide du tapis',
      'Couper en morceaux avec un couteau humide',
      'Servir avec sauce soja, wasabi et gingembre'
    ],
    prepTime: 30,
    cookTime: 20,
    servings: 4,
    image: 'https://images.unsplash.com/photo-1717988732486-285ea23a6f88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHN1c2hpfGVufDF8fHx8MTc2MTcxNzY5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chef Yuki'
  },
  {
    id: '4',
    name: 'Tacos al Pastor',
    description: 'Tacos mexicains authentiques avec porc mariné et ananas grillé',
    region: 'Mexique',
    type: 'plat',
    diets: ['sans lactose'],
    ingredients: ['800g épaule de porc', '1 ananas', 'Tortillas de maïs', '1 oignon', 'Coriandre fraîche', 'Citrons verts', 'Piment chipotle', 'Épices mexicaines'],
    instructions: [
      'Mariner le porc avec les épices et le piment pendant 4 heures',
      'Griller le porc mariné jusqu\'à cuisson complète',
      'Griller des tranches d\'ananas',
      'Couper le porc et l\'ananas en petits morceaux',
      'Chauffer les tortillas',
      'Garnir avec le porc, l\'ananas, l\'oignon et la coriandre',
      'Servir avec des quartiers de citron vert'
    ],
    prepTime: 240,
    cookTime: 30,
    servings: 6,
    image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXhpY2FuJTIwdGFjb3N8ZW58MXx8fHwxNzYxNjg3Nzc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chef Carlos'
  },
  {
    id: '5',
    name: 'Curry de Légumes',
    description: 'Curry indien végétarien épicé et parfumé au lait de coco',
    region: 'Inde',
    type: 'plat',
    diets: ['végétarien', 'végétalien', 'sans gluten', 'sans lactose'],
    ingredients: ['2 pommes de terre', '1 chou-fleur', '200g pois chiches', '400ml lait de coco', '2 tomates', 'Oignon', 'Ail', 'Gingembre', 'Curry en poudre', 'Cumin', 'Coriandre', 'Curcuma'],
    instructions: [
      'Faire revenir l\'oignon, l\'ail et le gingembre',
      'Ajouter les épices et faire griller 1 minute',
      'Ajouter les légumes coupés en morceaux',
      'Verser le lait de coco et les tomates',
      'Laisser mijoter 25 minutes jusqu\'à ce que les légumes soient tendres',
      'Ajouter les pois chiches',
      'Servir avec du riz basmati et du pain naan'
    ],
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    image: 'https://images.unsplash.com/photo-1710091691802-7dedb8af9a77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeXxlbnwxfHx8fDE3NjE3NDI2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chef Priya'
  },
  {
    id: '6',
    name: 'Tom Yum Goong',
    description: 'Soupe thaïlandaise épicée et aigre aux crevettes',
    region: 'Thaïlande',
    type: 'entrée',
    diets: ['sans gluten', 'sans lactose'],
    ingredients: ['300g crevettes', '4 tasses bouillon', 'Citronnelle', 'Feuilles de lime kaffir', 'Galanga', 'Piments rouges', 'Champignons', 'Tomates cerises', 'Jus de citron vert', 'Sauce de poisson', 'Coriandre'],
    instructions: [
      'Porter le bouillon à ébullition',
      'Ajouter la citronnelle, le galanga et les feuilles de lime',
      'Laisser infuser 5 minutes',
      'Ajouter les champignons et les tomates',
      'Ajouter les crevettes et cuire 3 minutes',
      'Assaisonner avec la sauce de poisson et le jus de citron vert',
      'Ajouter les piments',
      'Garnir de coriandre et servir chaud'
    ],
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGFpJTIwc291cHxlbnwxfHx8fDE3NjE3NDM5MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    author: 'Chef Somchai'
  }
];
