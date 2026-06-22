import type { ProductCard } from '../components/demo/DemoProductCard';
import { findProduct } from './demoProducts';

export interface ScriptedTurn {
  visitor: string;
  agent: string;
  productCards?: ProductCard[];
}

export interface DemoScenario {
  id: string;
  title: string;
  trigger: string;
  summary: string;
  turns: ScriptedTurn[];
}

const scenarios: DemoScenario[] = [
  {
    id: 'sale',
    title: 'Sale Finder',
    trigger: "What's on sale?",
    summary: 'Discover discounted products and limited-time deals.',
    turns: [
      {
        visitor: "What's on sale?",
        agent: "Great question! We have two fantastic deals right now. The **Brazil Santos**   a smooth, crowd-pleasing medium roast   is just $11.99 (was $14.99). We also have the **Burr Coffee Grinder** on sale at $99.99, down from $129.99   perfect for anyone looking to elevate their brew. Both won't last long at these prices!",
        productCards: [
          findProduct('brazil-santos'),
          findProduct('burr-grinder'),
        ].filter(Boolean) as ProductCard[],
      },
    ],
  },
  {
    id: 'roast-comparison',
    title: 'Roast Comparison',
    trigger: 'Light vs dark roast?',
    summary: 'Understand the difference between light and dark roasts.',
    turns: [
      {
        visitor: "What's the difference between light and dark roast?",
        agent: "Great question! The roast level dramatically affects flavor. **Light roasts** preserve the bean's origin characteristics   floral, fruity, and bright with higher acidity. **Dark roasts** develop deeper, bolder flavors with fuller body and lower acidity. Here's a comparison of two of our most popular coffees   the Ethiopian Yirgacheffe (light) and Sumatra Mandheling (dark):",
        productCards: [
          findProduct('eth-yirgacheffe'),
          findProduct('sumatra-mandheling'),
        ].filter(Boolean) as ProductCard[],
      },
    ],
  },
  {
    id: 'espresso',
    title: 'Espresso Picks',
    trigger: 'Best coffee for espresso?',
    summary: 'Find the perfect coffee for pulling amazing espresso shots.',
    turns: [
      {
        visitor: 'What coffee do you recommend for espresso?',
        agent: "For espresso, you'll want a coffee that produces rich crema and bold flavor. Our **Espresso Blend** ($15.99) is purpose-built   a dark roast with chocolate notes and fantastic crema. The **Kenya AA** ($19.99) is fantastic if you prefer a brighter, fruitier shot. For something truly unique, the **Yemen Mocha** ($21.99) offers a complex, winey single-origin experience. And if you want a crowd-pleasing daily driver, **Colombian Supremo** ($16.99) pulls beautifully too. Here are your top options:",
        productCards: [
          findProduct('espresso-blend'),
          findProduct('kenya-aa'),
          findProduct('yemen-mocha'),
          findProduct('colombia-supremo'),
        ].filter(Boolean) as ProductCard[],
      },
    ],
  },
  {
    id: 'multilingual',
    title: 'Multilingual',
    trigger: 'Parlez-vous français ?',
    summary: 'See the AI detect and switch languages automatically.',
    turns: [
      {
        visitor: 'Parlez-vous français ? Quel café recommandez-vous pour le matin ?',
        agent: "Bonjour ! Oui, je parle français. Pour le matin, je recommande notre **Colombia Supremo** (16,99 $)   un café doux aux notes de caramel et de noisette, parfait pour bien commencer la journée. Si vous préférez quelque chose de plus corsé, l'**Espresso Blend** (15,99 $) est également excellent. Les deux sont disponibles en mouture pour cafetière filtre ou en grains entiers. Désirez-vous d'autres recommandations ?",
        productCards: [
          findProduct('colombia-supremo'),
          findProduct('espresso-blend'),
        ].filter(Boolean) as ProductCard[],
      },
    ],
  },
  {
    id: 'bulk',
    title: 'Bulk Order',
    trigger: '50 bags for office',
    summary: 'Inquire about wholesale pricing and volume discounts.',
    turns: [
      {
        visitor: 'We need 50 bags of coffee for our office. Do you offer bulk pricing?',
        agent: "Absolutely   we can definitely work out a volume discount for 50+ bags! Our **Brazil Santos** at $14.99/bag is our most popular office coffee   it's smooth, crowd-pleasing, and affordable at scale. At 50 bags, that comes to $749.50 at retail. If your team prefers something bolder, the **Sumatra Mandheling** ($17.99) is also excellent for office brewing. For equipment, a **Burr Coffee Grinder** ($99.99 on sale) would make a big difference in freshness. Would you like me to break down the pricing further?",
        productCards: [
          findProduct('brazil-santos'),
          findProduct('sumatra-mandheling'),
          findProduct('burr-grinder'),
        ].filter(Boolean) as ProductCard[],
      },
    ],
  },
];

export default scenarios;
