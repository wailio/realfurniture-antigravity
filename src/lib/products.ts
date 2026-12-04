export interface ProductFinish {
  name: string;
  color: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
  category: string;
  brand: string;
  featured?: boolean;
  createdAt?: string;
  finishes?: ProductFinish[];
  features?: string[];
}

export const COIFFEUSE_IMAGES = [
  '/products/coiffeuses/cof.jpg',
  '/products/coiffeuses/cof.jpg',
  '/products/coiffeuses/cof.jpg',
  '/products/coiffeuses/cof.jpg',
];

export const FAUTEUIL_IMAGES = [
  '/products/fauteuils/chair.jpg',
  '/products/fauteuils/chair.jpg',
  '/products/fauteuils/chair.jpg',
  '/products/fauteuils/chair.jpg',
];

export const CHAMBRE_IMAGES = [
  '/products/chambre/sleep.jpg',
  '/products/chambre/sleep.jpg',
  '/products/chambre/sleep.jpg',
  '/products/chambre/sleep.jpg',
];

export const ARMOIRE_IMAGES = [
  '/products/armoire/armr.jpg',
  '/products/armoire/armr.jpg',
  '/products/armoire/armr.jpg',
  '/products/armoire/armr.jpg',
];

export const COMMODE_IMAGES = [
  '/products/commode/com.jpg',
  '/products/commode/com.jpg',
  '/products/commode/com.jpg',
  '/products/commode/com.jpg',
];

export const SALLE_IMAGES = COIFFEUSE_IMAGES;
export const SALON_IMAGES = FAUTEUIL_IMAGES;
export const ACCESSOIRE_IMAGES = COMMODE_IMAGES;

export const DEFAULT_FINISHES: ProductFinish[] = [
  { name: 'Marron', color: '#5A3D28' },
  { name: 'Blanc Ivoire', color: '#EDE8DF' },
  { name: 'Ivoire / Nature', color: '#C8B293' },
  { name: 'Noir Ébène', color: '#1A1A1A' },
];

export const DEFAULT_FEATURES: string[] = [
  'Dimensions sur mesure, pensées pour un aménagement fluide au quotidien.',
  'Ensemble coordonné avec finitions nobles et assemblages de haute précision.',
  '4 finitions exclusives disponibles : marron noble, blanc pur, ivoire naturel, noir ébène.',
];

/* ── Static seed data with authentic Le Bardo Home photos ── */
export const products: Product[] = [
  {
    id: 1,
    name: "Fauteuil Bouclé Nuage & Guéridon",
    description: "Fauteuil enveloppant en tissu bouclé crème avec assise moelleuse et lignes sculpturales intemporelles.",
    price: 49000,
    originalPrice: 58000,
    discount: 16,
    image: "/products/fauteuils/chair.jpg",
    images: FAUTEUIL_IMAGES,
    category: "sofas",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 3,
    name: "Fauteuil Lounge Ivoire Royale",
    description: "Fauteuil de salon ou de chambre au galbe généreux, confectionné dans un textile bouclé haute résilience.",
    price: 54000,
    originalPrice: 64000,
    discount: 16,
    image: "/products/fauteuils/chair.jpg",
    images: FAUTEUIL_IMAGES,
    category: "sofas",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 4,
    name: "Chaise Coiffeuse & Salon Velours",
    description: "Assise raffinée associant confort ergonomique, dossier arrondi et piètement bois massif soigné.",
    price: 38000,
    originalPrice: 45000,
    discount: 16,
    image: "/products/fauteuils/chair.jpg",
    images: FAUTEUIL_IMAGES,
    category: "sofas",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 5,
    name: "Fauteuil Sculpté Cocon Crème",
    description: "Pièce maîtresse cosy pensée pour sublimer votre coin lecture ou votre suite parentale.",
    price: 46000,
    originalPrice: 55000,
    discount: 16,
    image: "/products/fauteuils/chair.jpg",
    images: FAUTEUIL_IMAGES,
    category: "sofas",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 6,
    name: "Suite Parentale Majestueuse & Chevets",
    description: "Ensemble complet d'exception composé d'un lit double capitonné, de deux chevets et d'une finition soignée.",
    price: 185000,
    originalPrice: 220000,
    discount: 16,
    image: "/products/chambre/sleep.jpg",
    images: CHAMBRE_IMAGES,
    category: "chambres",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 7,
    name: "Chambre à Coucher Royale AURA",
    description: "Suite parentale d'une élégance intemporelle avec finitions artisanales et tête de lit raffinée.",
    price: 172000,
    originalPrice: 205000,
    discount: 16,
    image: "/products/chambre/sleep.jpg",
    images: CHAMBRE_IMAGES,
    category: "chambres",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 8,
    name: "Coiffeuse Arches Dorées & Assise",
    description: "Coiffeuse élégante à 4 tiroirs avec boutons dorés et triptyque de miroirs cintrés laiton.",
    price: 78000,
    originalPrice: 92000,
    discount: 15,
    image: "/products/coiffeuses/cof.jpg",
    images: COIFFEUSE_IMAGES,
    category: "salle-a-manger",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 9,
    name: "Bureau Coiffeuse Ivoire Prestige",
    description: "Bureau coiffeuse polyvalent avec rangements généreux, finition laquée mate et fauteuil assorti.",
    price: 84000,
    originalPrice: 99000,
    discount: 15,
    image: "/products/coiffeuses/cof.jpg",
    images: COIFFEUSE_IMAGES,
    category: "salle-a-manger",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 10,
    name: "Armoire 4 Portes Taupe Atelier",
    description: "Armoire spacieuse à 4 portes battantes avec poignées dorées élancées, penderies et étagères modulables.",
    price: 118000,
    originalPrice: 139000,
    discount: 15,
    image: "/products/armoire/armr.jpg",
    images: ARMOIRE_IMAGES,
    category: "armoire",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 11,
    name: "Commode 6 Tiroirs Sauge & Noyer",
    description: "Grande commode à 6 tiroirs spacieux, finition vert sauge mate, poignées laiton et socle bois massif.",
    price: 68000,
    originalPrice: 80000,
    discount: 15,
    image: "/products/commode/com.jpg",
    images: COMMODE_IMAGES,
    category: "accessories",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 12,
    name: "Coiffeuse Royale Triple Miroir",
    description: "Table de beauté architecturale accompagnée de son fauteuil tapissé beige sable grand confort.",
    price: 89000,
    originalPrice: 105000,
    discount: 15,
    image: "/products/coiffeuses/cof.jpg",
    images: COIFFEUSE_IMAGES,
    category: "salle-a-manger",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 13,
    name: "Lit Capitonnée & Chevets ÉLITE",
    description: "Chambre à coucher complète avec tête de lit arrondie, chevets et finitions harmonieuses.",
    price: 198000,
    originalPrice: 235000,
    discount: 16,
    image: "/products/chambre/sleep.jpg",
    images: CHAMBRE_IMAGES,
    category: "chambres",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 14,
    name: "Dressing 4 Portes Poignées Laiton",
    description: "Grand dressing battant à moulures fines et quincaillerie haut de gamme pour un rangement optimal.",
    price: 124000,
    originalPrice: 146000,
    discount: 15,
    image: "/products/armoire/armr.jpg",
    images: ARMOIRE_IMAGES,
    category: "armoire",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 15,
    name: "Commode Double Classique Poignées Or",
    description: "Commode double rangement aux lignes droites et coulisses fluides pour sublimer votre chambre.",
    price: 64000,
    originalPrice: 76000,
    discount: 16,
    image: "/products/commode/com.jpg",
    images: COMMODE_IMAGES,
    category: "accessories",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 16,
    name: "Commode Basse Bois & Laiton Brossé",
    description: "Meuble de rangement 6 tiroirs combinant laque mate profonde et piètement noyer séché au four.",
    price: 72000,
    originalPrice: 85000,
    discount: 15,
    image: "/products/commode/com.jpg",
    images: COMMODE_IMAGES,
    category: "accessories",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 17,
    name: "Fauteuil de Détente Grand Confort",
    description: "Assise de relaxation d'architecte confectionnée en tissu bouclé texturé de haute densité.",
    price: 52000,
    originalPrice: 62000,
    discount: 16,
    image: "/products/fauteuils/chair.jpg",
    images: FAUTEUIL_IMAGES,
    category: "sofas",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
  {
    id: 18,
    name: "Suite Complète Cocon & Tissu Bouclé",
    description: "Chambre complète aux teintes douces et finitions soignées pour un sanctuaire de repos absolu.",
    price: 159000,
    originalPrice: 189000,
    discount: 16,
    image: "/products/chambre/sleep.jpg",
    images: CHAMBRE_IMAGES,
    category: "chambres",
    brand: "Le Bardo Home",
    featured: true,
    finishes: DEFAULT_FINISHES,
    features: DEFAULT_FEATURES,
  },
];

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-DZ").format(price) + " DZD";
}
