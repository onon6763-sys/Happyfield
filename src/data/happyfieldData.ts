export type MenuCategory =
  | 'All'
  | 'Pancakes'
  | 'Breakfast & Burgers'
  | 'Coffee & Drinks'
  | 'Happy Shop';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: string;
  description: string;
  note?: string;
}

export interface FeaturedDish {
  id: string;
  title: string;
  price: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
}

export const BRAND_IMAGES = {
  heroDiner: '/src/assets/images/hero_happyfield_diner_1798089342075.jpg',
  pancakeStack: '/src/assets/images/dish_pancake_stack_1798089341938.jpg',
  mclovinMuffin: '/src/assets/images/dish_mclovin_muffin_1798089343192.jpg',
  savouryStack: '/src/assets/images/dish_savoury_stack_1798089342627.jpg',
  coffeeShakes: '/src/assets/images/drinks_coffee_shakes_1798089343409.jpg',
  happyShop: '/src/assets/images/story_happy_shop_1798089344612.jpg',
} as const;

export const BUSINESS_INFO = {
  name: 'Happyfield',
  dinerAddress: '96 Ramsay Street, Haberfield NSW 2045',
  shopAddress: '68 Dalhousie Street, Haberfield NSW 2045',
  phoneDisplay: '(02) 9716 5168',
  phoneHref: 'tel:+61297165168',
  email: 'hello@happyfield.com.au',
  emailHref: 'mailto:hello@happyfield.com.au',
  instagramHandle: '@happyfield.haberfield',
  instagramHref: 'https://www.instagram.com/happyfield.haberfield/',
  websiteHref: 'https://www.happyfield.com.au/',
  dinerHours: 'Mon – Sun, 7:30 am – 3:30 pm',
  shopDayHours: 'Fri – Mon, 8:30 am – 3:00 pm',
  shopNightHours: 'Thu – Sat, 5:00 pm – 9:00 pm',
  shopClosed: 'Closed Tue & Wed',
  founders: 'Chris Theodosi & Jesse Orleans',
} as const;

export const FEATURED_DISHES: FeaturedDish[] = [
  {
    id: 'featured-short-stack',
    title: 'Short Stack',
    price: '$20.50',
    kicker: 'House Icon · Sweet',
    description:
      'Three light, foldable buttermilk pancakes served with whipped Pepe Saya cultured butter and 100% Canadian maple syrup from Quebec.',
    image: BRAND_IMAGES.pancakeStack,
    alt: 'Tall stack of golden fluffy buttermilk pancakes with cultured butter and maple syrup poured over top',
  },
  {
    id: 'featured-mclovin',
    title: 'McLovin Muffin',
    price: '$19.90',
    kicker: 'Signature · Griddle',
    description:
      'Handmade herb chicken sausage patty, silky folded eggs, melted aged cheddar, chipotle mayo, and chicken ‘n’ herb salt.',
    image: BRAND_IMAGES.mclovinMuffin,
    alt: 'Toasted English muffin sandwich with seared chicken sausage patty, folded egg, melted cheddar, and golden hash brown',
  },
  {
    id: 'featured-savoury-stack',
    title: 'Savoury Stack',
    price: '$28.90',
    kicker: 'Signature · All Day',
    description:
      'Fluffy buttermilk pancakes stacked with two fried eggs, crispy smoked bacon, Pepe Saya butter, and warm Canadian maple syrup.',
    image: BRAND_IMAGES.savouryStack,
    alt: 'Savoury pancake stack topped with two sunny-side-up eggs, crispy streaky bacon, butter dish, and maple syrup',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Pancakes',
  'Breakfast & Burgers',
  'Coffee & Drinks',
  'Happy Shop',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'short-stack',
    name: 'Short Stack',
    category: 'Pancakes',
    price: '$20.50',
    description:
      'Three classic fluffy pancakes served with Pepe Saya cultured butter and 100% Canadian maple syrup.',
    note: 'Most Ordered · V',
  },
  {
    id: 'savoury-stack',
    name: 'Savoury Stack',
    category: 'Pancakes',
    price: '$28.90',
    description:
      'Buttermilk pancakes paired with two fried eggs, crispy bacon, Pepe Saya butter, and Quebec maple syrup.',
    note: 'Diner Classic',
  },
  {
    id: 'sweet-stack',
    name: 'Sweet Stack',
    category: 'Pancakes',
    price: '$26.50',
    description:
      'Fluffy pancake stack layered with Chantilly cream, raspberry purée, seasonal berries, strawberry gel, and almond crumble.',
    note: 'House Favourite · V',
  },
  {
    id: 'happiest-meal',
    name: 'The Happiest Meal',
    category: 'Pancakes',
    price: '$32.00',
    description:
      'Our celebrated combo plate uniting fluffy buttermilk pancakes, golden hash browns, and a specialty breakfast muffin.',
    note: 'Best of Happyfield',
  },
  {
    id: 'mclovin-muffin',
    name: 'McLovin Muffin',
    category: 'Breakfast & Burgers',
    price: '$19.90',
    description:
      'Handmade chicken sausage patty, folded eggs, cheddar cheese, chipotle mayo, and chicken ‘n’ herb salt.',
    note: 'Signature Muffin',
  },
  {
    id: 'broken-egg-burger',
    name: 'Broken Egg Burger',
    category: 'Breakfast & Burgers',
    price: '$18.90',
    description:
      'Crispy bacon, fried egg, and melted cheddar cheese finished with house herbed mayo or smoky BBQ sauce.',
    note: 'All Day',
  },
  {
    id: 'happiest-eggs',
    name: 'Happiest Eggs & Toast',
    category: 'Breakfast & Burgers',
    price: '$16.50',
    description:
      'Two free-range eggs cooked your way on thick toasted sourdough with whipped Pepe Saya butter.',
    note: 'V',
  },
  {
    id: 'happy-hashbrown',
    name: 'Crispy Happy Hash Brown',
    category: 'Breakfast & Burgers',
    price: '$6.50',
    description:
      'Golden double-fried potato hash brown dusted with house chicken ‘n’ herb seasoning.',
    note: 'Side · V',
  },
  {
    id: 'bottomless-batch',
    name: 'Bottomless Single O Batch Brew',
    category: 'Coffee & Drinks',
    price: '$7.50',
    description:
      'Dine-in diner refills poured fresh throughout your morning from Single O’s rotating single origin roast.',
    note: 'Dine-In Only',
  },
  {
    id: 'single-o-espresso',
    name: 'Single O Espresso & Milk Coffee',
    category: 'Coffee & Drinks',
    price: '$4.80',
    description:
      'Crafted with Single O’s Collider blend — silky flat whites, velvety lattes, and crisp long blacks.',
    note: 'Hot or Iced',
  },
  {
    id: 'choc-malt-shake',
    name: 'Choc Malt Thickshake',
    category: 'Coffee & Drinks',
    price: '$9.50',
    description:
      'Retro diner-style chocolate malt shake whipped thick and topped with chantilly cream.',
    note: 'Classic Diner',
  },
  {
    id: 'house-lemonade',
    name: 'House-Made Lemonade',
    category: 'Coffee & Drinks',
    price: '$7.00',
    description:
      'Bright fresh-pressed citrus lemonade served over crushed ice with fresh mint.',
    note: 'Zero Proof',
  },
  {
    id: 'maple-espresso-martini',
    name: 'Maple Espresso Martini',
    category: 'Coffee & Drinks',
    price: '$19.00',
    description:
      'Single O cold-extracted espresso shaken with 100% Canadian maple syrup for a smooth morning finish.',
    note: 'Licensed',
  },
  {
    id: 'mcfly-muffin',
    name: 'McFly Muffin',
    category: 'Happy Shop',
    price: '$18.50',
    description:
      'Pork sausage patty, folded egg, American cheddar, miso caramelised onions, and chipotle mayo.',
    note: '68 Dalhousie St',
  },
  {
    id: 'big-happy-burger',
    name: 'The BIG Happy Burger',
    category: 'Happy Shop',
    price: '$17.50',
    description:
      'Two smashed beef patties, double American cheese, crisp pickles, diced onion, and Happy Shop sauce.',
    note: 'Happy Days & Nights',
  },
  {
    id: 'orleans-beignets',
    name: 'Mr. Orleans’ Famous Beignets',
    category: 'Happy Shop',
    price: '$14.00',
    description:
      'Hand-crafted pillows of fried dough dusted generously with icing sugar. Made fresh to order.',
    note: 'Sweet Specialty · V',
  },
  {
    id: 'canadian-maple-bottle',
    name: '100% Canadian Gold Maple Syrup',
    category: 'Happy Shop',
    price: '$24.00',
    description:
      'Take a bottle of our authentic Quebec gold maple syrup home along with Happyfield mugs, tees, and caps.',
    note: 'Retail Pantry',
  },
];

export const STORY_PILLARS = [
  {
    number: '01',
    title: 'North American Diner Warmth',
    description:
      'Founded by Chris Theodosi and Jesse Orleans, Happyfield pairs bright sunshine-yellow walls with the unhurried comfort of a classic Canadian corner diner.',
  },
  {
    number: '02',
    title: 'Cultured Butter & Quebec Maple',
    description:
      'Every pancake stack is folded light and tender on the griddle, then finished with whipped Pepe Saya butter and authentic 100% Canadian maple syrup.',
  },
  {
    number: '03',
    title: 'Bottomless Single O Coffee',
    description:
      'From crisp Collider blend flat whites to free-flowing batch brew refills, our coffee bar runs from the first 7:30 am pour right through afternoon brunch.',
  },
];
