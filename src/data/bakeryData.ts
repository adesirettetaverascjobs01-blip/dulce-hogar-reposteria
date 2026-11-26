import heroCleanImg from '../assets/images/hero_dulce_hogar_clean_1795628815839.jpg';
import vainillaImg from '../assets/images/product_bizcocho_vainilla_1795628797078.jpg';
import chocolateImg from '../assets/images/product_bizcocho_chocolate_1795628797438.jpg';
import pinaImg from '../assets/images/product_bizcocho_pina_1795628798213.jpg';
import galletasAvenaImg from '../assets/images/product_galletas_avena_1795628798885.jpg';
import flanCarameloImg from '../assets/images/product_flan_caramelo_1795628798178.jpg';
import tresLechesImg from '../assets/images/product_tres_leches_1795628799262.jpg';

export type ProductCategory = 'Bizcochos' | 'Galletas' | 'Postres y Dulces';

export interface BakeryProduct {
  id: string;
  name: string;
  price: number;
  unitLabel: string;
  category: ProductCategory;
  description: string;
  servings: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface CelebrationPreset {
  id: string;
  title: string;
  subtitle: string;
  items: { productId: string; quantity: number }[];
}

export const BUSINESS_INFO = {
  name: 'Dulce Hogar Repostería',
  shortLocation: 'Las Palomas, Licey al Medio, Santiago',
  address: 'Calle Principal #12, Las Palomas, Licey al Medio, Santiago',
  schedule: 'Lunes a sábado, 8:00 a. m. – 6:00 p. m.',
  whatsappDisplay: '809-000-0000',
  whatsappNumber: '18090000000',
  note: 'Número de prueba',
} as const;

export interface OrderFormProduct {
  id: string;
  name: string;
  price: number;
  optionLabel: string;
}

export const ORDER_FORM_PRODUCTS: OrderFormProduct[] = [
  {
    id: 'bizcocho-vainilla',
    name: 'Bizcocho de vainilla',
    price: 650,
    optionLabel: 'Bizcocho de vainilla — RD$650',
  },
  {
    id: 'bizcocho-chocolate',
    name: 'Bizcocho de chocolate',
    price: 700,
    optionLabel: 'Bizcocho de chocolate — RD$700',
  },
  {
    id: 'bizcocho-pina',
    name: 'Bizcocho de piña',
    price: 1300,
    optionLabel: 'Bizcocho de piña — RD$1,300',
  },
  {
    id: 'galletas-avena',
    name: 'Galletas de avena',
    price: 250,
    optionLabel: 'Galletas de avena — RD$250 la docena',
  },
  {
    id: 'flan-caramelo',
    name: 'Flan de caramelo',
    price: 400,
    optionLabel: 'Flan de caramelo — RD$400',
  },
  {
    id: 'tres-leches',
    name: 'Tres leches',
    price: 175,
    optionLabel: 'Tres leches — RD$175 la porción',
  },
];

export const CELEBRATION_TYPES = [
  'Cumpleaños',
  'Bautizo',
  'Reunión familiar',
  'Aniversario o boda',
  'Antojo o regalo',
  'Otra celebración',
] as const;

export const HERO_IMAGE = {
  src: heroCleanImg,
  alt: 'Bizcocho artesanal decorado con suspiro blanco, galletas de avena y flan de caramelo sobre mesa de madera en Dulce Hogar Repostería',
};

export const PRODUCTS: BakeryProduct[] = [
  {
    id: 'bizcocho-vainilla',
    name: 'Bizcocho de vainilla',
    price: 650,
    unitLabel: 'Por encargo',
    category: 'Bizcochos',
    description:
      'Masa suave y esponjosa con esencia natural de vainilla, cubierto con suspiro tradicional ideal para cumpleaños y bautizos.',
    servings: '12 a 15 porciones aprox.',
    highlights: [
      'Suspiro blanco suave hecho al día',
      'Masa esponjosa receta de la casa',
      'Ideal para dedicatorias personalizadas',
    ],
    image: vainillaImg,
    imageAlt:
      'Bizcocho de vainilla cubierto con suspiro blanco sobre pedestal de porcelana',
  },
  {
    id: 'bizcocho-chocolate',
    name: 'Bizcocho de chocolate',
    price: 700,
    unitLabel: 'Por encargo',
    category: 'Bizcochos',
    description:
      'Bizcocho húmedo de cacao oscuro con cobertura cremosa de chocolate y rizos artesanales para celebraciones especiales.',
    servings: '12 a 15 porciones aprox.',
    highlights: [
      'Cacao intenso y miga húmeda',
      'Baño cremoso de chocolate artesanal',
      'Decorado con virutas de chocolate oscuro',
    ],
    image: chocolateImg,
    imageAlt:
      'Bizcocho de chocolate húmedo con baño brillante de chocolate y virutas de cacao',
  },
  {
    id: 'bizcocho-pina',
    name: 'Bizcocho de piña',
    price: 1300,
    unitLabel: 'Por encargo',
    category: 'Bizcochos',
    description:
      'Clásico dominicano horneado con rodajas de piña caramelizada y cerezas, jugoso y perfecto para compartir en familia.',
    servings: '18 a 22 porciones aprox.',
    highlights: [
      'Piña fresca caramelizada al horno',
      'Tamaño familiar para grandes celebraciones',
      'Acabado brillante con cerezas clásicas',
    ],
    image: pinaImg,
    imageAlt: 'Bizcocho de piña caramelizada con cerezas sobre base blanca',
  },
  {
    id: 'galletas-avena',
    name: 'Galletas de avena',
    price: 250,
    unitLabel: 'La docena',
    category: 'Galletas',
    description:
      'Crujientes por fuera y suaves por dentro, preparadas con avena en hojuelas y un toque cálido de canela y vainilla.',
    servings: '12 unidades por pedido',
    highlights: [
      'Horneadas con avena entera y canela',
      'Bordes dorados y centro tierno',
      'Empacadas listas para regalar o servir',
    ],
    image: galletasAvenaImg,
    imageAlt: 'Docena de galletas caseras de avena doradas sobre papel vegetal',
  },
  {
    id: 'flan-caramelo',
    name: 'Flan de caramelo',
    price: 400,
    unitLabel: 'Por encargo',
    category: 'Postres y Dulces',
    description:
      'Textura cremosa y firme hecha en casa, bañado en caramelo dorado artesanal listo para llevar a la mesa.',
    servings: '8 a 10 porciones aprox.',
    highlights: [
      'Caramelo dorado hecho al momento',
      'Textura suave sin burbujas',
      'Perfecto como centro de mesa dulce',
    ],
    image: flanCarameloImg,
    imageAlt:
      'Flan de caramelo artesanal bañado en salsa ámbar sobre plato blanco',
  },
  {
    id: 'tres-leches',
    name: 'Tres leches',
    price: 175,
    unitLabel: 'La porción',
    category: 'Postres y Dulces',
    description:
      'Bizcocho bien mojadito en mezcla de tres leches, coronado con crema batida suave y un toque de canela.',
    servings: '1 porción individual generosa',
    highlights: [
      'Remojado en mezcla clásica de tres leches',
      'Crema batida ligera y canela molida',
      'Ideal para antojos o mesas de postres',
    ],
    image: tresLechesImg,
    imageAlt:
      'Porción individual de tres leches con crema batida, canela y fresa fresca',
  },
];

export const CELEBRATION_PRESETS: CelebrationPreset[] = [
  {
    id: 'preset-cumpleanos',
    title: 'Cumpleaños en casa',
    subtitle: '1 Bizcocho de vainilla + 1 docena de galletas',
    items: [
      { productId: 'bizcocho-vainilla', quantity: 1 },
      { productId: 'galletas-avena', quantity: 1 },
    ],
  },
  {
    id: 'preset-bautizo',
    title: 'Bautizo familiar',
    subtitle: '1 Bizcocho de piña + 1 Flan de caramelo',
    items: [
      { productId: 'bizcocho-pina', quantity: 1 },
      { productId: 'flan-caramelo', quantity: 1 },
    ],
  },
  {
    id: 'preset-mesa',
    title: 'Mesa dulce completa',
    subtitle: '1 Bizcocho de chocolate + 2 doc. galletas + 4 Tres leches',
    items: [
      { productId: 'bizcocho-chocolate', quantity: 1 },
      { productId: 'galletas-avena', quantity: 2 },
      { productId: 'tres-leches', quantity: 4 },
    ],
  },
];

export function formatRD(amount: number): string {
  return `RD$ ${amount.toLocaleString('en-US')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
