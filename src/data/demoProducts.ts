import type { ProductCard } from '../components/demo/DemoProductCard';

function coffeeImage(name: string, bg1: string, bg2: string, roast: string, price: string, origin: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient>
      <linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(255,255,255,0.12)"/><stop offset="100%" stop-color="rgba(255,255,255,0.02)"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <rect x="20" y="20" width="360" height="360" rx="12" fill="url(#h)"/>
    <!-- bag shape -->
    <path d="M110 300 L125 100 L275 100 L290 300 Z" fill="rgba(255,255,255,0.75)" stroke="rgba(0,0,0,0.06)" stroke-width="2"/>
    <path d="M120 100 L130 70 L270 70 L280 100 Z" fill="rgba(255,255,255,0.85)" stroke="rgba(0,0,0,0.04)" stroke-width="1"/>
    <rect x="140" y="80" width="120" height="16" rx="3" fill="${bg1}" opacity="0.3"/>
    <!-- label -->
    <rect x="130" y="150" width="140" height="70" rx="6" fill="${bg1}" opacity="0.15" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
    <text x="200" y="190" text-anchor="middle" font-size="11" font-weight="600" fill="rgba(255,255,255,0.7)" font-family="sans-serif" letter-spacing="1">${origin}</text>
    <!-- beans -->
    <ellipse cx="160" cy="230" rx="8" ry="5" fill="${bg1}" opacity="0.25" transform="rotate(-20 160 230)"/>
    <ellipse cx="200" cy="238" rx="8" ry="5" fill="${bg1}" opacity="0.25" transform="rotate(10 200 238)"/>
    <ellipse cx="240" cy="228" rx="8" ry="5" fill="${bg1}" opacity="0.25" transform="rotate(-35 240 228)"/>
    <!-- text -->
    <text x="200" y="320" text-anchor="middle" font-size="19" font-weight="700" fill="white" font-family="sans-serif">${name}</text>
    <text x="200" y="347" text-anchor="middle" font-size="13" fill="rgba(255,255,255,0.55)" font-family="sans-serif">${roast} • ${price}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function equipmentImage(name: string, bg1: string, bg2: string, price: string, icon: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient>
      <linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(255,255,255,0.12)"/><stop offset="100%" stop-color="rgba(255,255,255,0.02)"/></linearGradient>
    </defs>
    <rect width="400" height="400" fill="url(#g)"/>
    <rect x="20" y="20" width="360" height="360" rx="12" fill="url(#h)"/>
    <text x="200" y="210" text-anchor="middle" font-size="72" fill="rgba(255,255,255,0.12)" font-family="sans-serif">${icon}</text>
    <text x="200" y="310" text-anchor="middle" font-size="19" font-weight="700" fill="white" font-family="sans-serif">${name}</text>
    <text x="200" y="337" text-anchor="middle" font-size="13" fill="rgba(255,255,255,0.55)" font-family="sans-serif">${price}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const demoProducts: ProductCard[] = [
  {
    productId: 'eth-yirgacheffe',
    name: 'Ethiopian Yirgacheffe',
    price: '$18.99',
    image: coffeeImage('Ethiopian Yirgacheffe', '#D4A574', '#B8865A', 'Light Roast', '$18.99', 'ETHIOPIA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.8,
    ratingCount: 342,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Espresso', 'Pour Over'] },
      { label: 'Size', options: ['12 oz', '2 lb', '5 lb'] },
    ],
    attributes: {
      Origin: 'Ethiopia',
      'Roast Level': 'Light',
      Altitude: '1,800m – 2,200m',
      Process: 'Washed',
      Acidity: 'Bright',
      Body: 'Light   Silky',
      'Tasting Notes': 'Floral, citrus, tea-like',
    },
  },
  {
    productId: 'kenya-aa',
    name: 'Kenya AA',
    price: '$19.99',
    image: coffeeImage('Kenya AA', '#C4956A', '#A67B54', 'Light Roast', '$19.99', 'KENYA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.7,
    ratingCount: 215,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Espresso', 'Pour Over'] },
      { label: 'Size', options: ['12 oz', '2 lb'] },
    ],
    attributes: {
      Origin: 'Kenya',
      'Roast Level': 'Light',
      Altitude: '1,500m – 1,800m',
      Process: 'Washed',
      Acidity: 'High   Winey',
      Body: 'Medium',
      'Tasting Notes': 'Blackcurrant, winey, bright',
    },
  },
  {
    productId: 'rwanda-nyungwe',
    name: 'Rwanda Nyungwe',
    price: '$18.99',
    image: coffeeImage('Rwanda Nyungwe', '#BFA286', '#A38B73', 'Light Roast', '$18.99', 'RWANDA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.5,
    ratingCount: 178,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Pour Over'] },
      { label: 'Size', options: ['12 oz', '2 lb'] },
    ],
    attributes: {
      Origin: 'Rwanda',
      'Roast Level': 'Light',
      Altitude: '1,700m – 2,000m',
      Process: 'Washed',
      Acidity: 'Medium   Bright',
      Body: 'Light   Tea-like',
      'Tasting Notes': 'Stone fruit, jasmine, delicate',
    },
  },
  {
    productId: 'colombia-supremo',
    name: 'Colombian Supremo',
    price: '$16.99',
    image: coffeeImage('Colombian Supremo', '#8B6F47', '#6D5535', 'Medium Roast', '$16.99', 'COLOMBIA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.6,
    ratingCount: 289,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Espresso', 'Pour Over', 'Drip'] },
      { label: 'Size', options: ['12 oz', '2 lb', '5 lb'] },
    ],
    attributes: {
      Origin: 'Colombia',
      'Roast Level': 'Medium',
      Altitude: '1,500m – 1,800m',
      Process: 'Washed',
      Acidity: 'Medium   Smooth',
      Body: 'Medium   Creamy',
      'Tasting Notes': 'Caramel, nutty, smooth',
    },
  },
  {
    productId: 'guatemala-antigua',
    name: 'Guatemala Antigua',
    price: '$16.99',
    image: coffeeImage('Guatemala Antigua', '#7A5C3A', '#5E4429', 'Medium Roast', '$16.99', 'GUATEMALA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.4,
    ratingCount: 203,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Espresso', 'Pour Over'] },
      { label: 'Size', options: ['12 oz', '2 lb'] },
    ],
    attributes: {
      Origin: 'Guatemala',
      'Roast Level': 'Medium',
      Altitude: '1,600m – 1,900m',
      Process: 'Washed',
      Acidity: 'Medium   Balanced',
      Body: 'Medium   Full',
      'Tasting Notes': 'Cocoa, spice, balanced',
    },
  },
  {
    productId: 'costa-rica-tarrazu',
    name: 'Costa Rica Tarrazu',
    price: '$17.99',
    image: coffeeImage('Costa Rica Tarrazu', '#A6825A', '#8A6A44', 'Medium Roast', '$17.99', 'COSTA RICA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.5,
    ratingCount: 156,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'V60', 'Chemex', 'Drip'] },
      { label: 'Size', options: ['12 oz', '2 lb'] },
    ],
    attributes: {
      Origin: 'Costa Rica',
      'Roast Level': 'Medium',
      Altitude: '1,200m – 1,700m',
      Process: 'Honey',
      Acidity: 'Bright   Citrus',
      Body: 'Medium   Clean',
      'Tasting Notes': 'Honey, citrus, clean',
    },
  },
  {
    productId: 'brazil-santos',
    name: 'Brazil Santos',
    price: '$14.99',
    salePrice: '$11.99',
    image: coffeeImage('Brazil Santos', '#6B4226', '#4E2F19', 'Medium Roast', '$14.99', 'BRAZIL'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.3,
    ratingCount: 412,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Drip', 'Espresso'] },
      { label: 'Size', options: ['12 oz', '2 lb', '5 lb'] },
    ],
    attributes: {
      Origin: 'Brazil',
      'Roast Level': 'Medium',
      Altitude: '800m – 1,200m',
      Process: 'Pulped Natural',
      Acidity: 'Low   Mild',
      Body: 'Medium   Smooth',
      'Tasting Notes': 'Nutty, chocolate, low acidity',
    },
  },
  {
    productId: 'sumatra-mandheling',
    name: 'Sumatra Mandheling',
    price: '$17.99',
    image: coffeeImage('Sumatra Mandheling', '#3E2723', '#2C1810', 'Dark Roast', '$17.99', 'INDONESIA'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.6,
    ratingCount: 267,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'French Press', 'Espresso'] },
      { label: 'Size', options: ['12 oz', '2 lb', '5 lb'] },
    ],
    attributes: {
      Origin: 'Indonesia',
      'Roast Level': 'Dark',
      Altitude: '1,200m – 1,600m',
      Process: 'Semi-Washed',
      Acidity: 'Low   Earthy',
      Body: 'Full   Heavy',
      'Tasting Notes': 'Earthy, chocolate, full-bodied',
    },
  },
  {
    productId: 'espresso-blend',
    name: 'Espresso Blend',
    price: '$15.99',
    image: coffeeImage('Espresso Blend', '#1A1A1A', '#000000', 'Dark Roast', '$15.99', 'BLEND'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.7,
    ratingCount: 521,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'Espresso'] },
      { label: 'Size', options: ['12 oz', '2 lb', '5 lb'] },
    ],
    attributes: {
      Origin: 'Blend (Brazil, Colombia, Sumatra)',
      'Roast Level': 'Dark',
      Altitude: 'Mixed',
      Process: 'Blend',
      Acidity: 'Low   Rich',
      Body: 'Full   Velvety',
      'Tasting Notes': 'Rich crema, bold, chocolate',
    },
  },
  {
    productId: 'yemen-mocha',
    name: 'Yemen Mocha',
    price: '$21.99',
    image: coffeeImage('Yemen Mocha', '#2C1810', '#1A0E08', 'Dark Roast', '$21.99', 'YEMEN'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.9,
    ratingCount: 98,
    variants: [
      { label: 'Grind', options: ['Whole Bean', 'Pour Over', 'French Press'] },
      { label: 'Size', options: ['12 oz'] },
    ],
    attributes: {
      Origin: 'Yemen',
      'Roast Level': 'Dark',
      Altitude: '1,900m – 2,400m',
      Process: 'Natural (Sun-Dried)',
      Acidity: 'Medium   Winey',
      Body: 'Full   Syrupy',
      'Tasting Notes': 'Complex, winey, spice, rare',
    },
  },
  {
    productId: 'pour-over-dripper',
    name: 'Ceramic Pour-Over Dripper',
    price: '$34.99',
    image: equipmentImage('Ceramic Pour-Over Dripper', '#8B8B7A', '#6B6B5E', '$34.99', '⚱'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.4,
    ratingCount: 87,
    variants: [
      { label: 'Color', options: ['Matte White', 'Matte Black', 'Terracotta'] },
      { label: 'Size', options: ['1 Cup', '3 Cups'] },
    ],
    attributes: {
      Type: 'Equipment',
      Material: 'Ceramic',
      'Dishwasher Safe': 'Yes',
      Compatibility: 'V60 filters',
    },
  },
  {
    productId: 'burr-grinder',
    name: 'Burr Coffee Grinder',
    price: '$129.99',
    salePrice: '$99.99',
    image: equipmentImage('Burr Coffee Grinder', '#5A5A5A', '#3D3D3D', '$99.99', '⚙'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.6,
    ratingCount: 312,
    variants: [
      { label: 'Color', options: ['Stainless Steel', 'Matte Black'] },
    ],
    attributes: {
      Type: 'Equipment',
      Material: 'Stainless Steel / Ceramic Burrs',
      'Grind Settings': '40 (Espresso to French Press)',
      Capacity: '8 oz hopper',
    },
  },
  {
    productId: 'gooseneck-kettle',
    name: 'Gooseneck Kettle',
    price: '$59.99',
    image: equipmentImage('Gooseneck Kettle', '#707070', '#505050', '$59.99', '🫖'),
    permalink: '#',
    stockStatus: 'instock',
    averageRating: 4.3,
    ratingCount: 145,
    variants: [
      { label: 'Color', options: ['Matte Black', 'Copper', 'Stainless Steel'] },
      { label: 'Capacity', options: ['0.9L', '1.2L'] },
    ],
    attributes: {
      Type: 'Equipment',
      Material: 'Stainless Steel',
      'Temperature Control': 'Yes (Digital)',
      'Gooseneck Spout': 'Precision pour',
    },
  },
];

export function findProduct(id: string): ProductCard | undefined {
  return demoProducts.find(p => p.productId === id);
}
