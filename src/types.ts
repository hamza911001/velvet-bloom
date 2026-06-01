export interface OlfactoryNote {
  name: string;
  type: 'top' | 'heart' | 'base';
  description: string;
  intensity: number; // 1-5 stars
  ingredients: string[];
  icon: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const OLFAC_NOTES: OlfactoryNote[] = [
  {
    name: "Spiced Saffron & Raspberry",
    type: "top",
    description: "An opening surge of vibrant, sweet wild raspberry fused with the rich, golden-spicy undertones of saffron and warm thyme.",
    intensity: 4,
    ingredients: ["Spanish Saffron", "Wild Raspberry", "Provence Thyme"],
    icon: "Sparkles"
  },
  {
    name: "Midnight Jasmine & Olibanum",
    type: "heart",
    description: "The velvety heart reveals itself with exotic night-blooming jasmine paired with mystical, warm frankincense (olibanum) resin.",
    intensity: 4,
    ingredients: ["Exotic Jasmine", "Olibanum Resin", "Warm Powdery Accord"],
    icon: "Flame"
  },
  {
    name: "Tuscan Leather & Black Suede",
    type: "base",
    description: "A deeply sensual, smoky base of hand-finished Tuscan leather, luxurious dark suede, warm amber wood, and dry animalic musk.",
    intensity: 5,
    ingredients: ["Raw Tuscan Leather", "Chinchilla Suede", "Warm Amber Resin", "Smoky Wood"],
    icon: "Shield"
  }
];

export const APP_REVIEWS: Review[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    location: "London, UK",
    rating: 5,
    date: "May 2026",
    text: "This is easily the most sophisticated alternative to Tuscan Leather I've ever experienced. It has a beautiful, rich raspberry opening that flows smoothly into a deeply comforting, high-end leather base. Lasts 10+ hours on my jacket!",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "2",
    name: "Farhan Ali",
    location: "Lahore, PK",
    rating: 5,
    date: "April 2026",
    text: "Pure luxury in a bottle. Velvet Bloom has an incredible projection that gets compliments wherever I go. For this price point and stellar presentation, it's an absolute masterpiece. 10/10 ENAAR!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200"
  },
  {
    id: "3",
    name: "David K.",
    location: "Dubai, UAE",
    rating: 5,
    date: "May 2026",
    text: "The smoky suede and amber resin are blended so perfectly. ENAAR has outdone themselves. It is unisex, powerful yet incredibly elegant, never overwhelming but always commands a room.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200"
  }
];

export const APP_FAQ: FAQItem[] = [
  {
    id: "q1",
    question: "Is Velvet Bloom suitable for both men and women?",
    answer: "Yes, absolutely. Velvet Bloom is designed as a Unisex fragrance. Its rich blend of warm spices, fruity saffron, and velvety amber-leather adapts beautifully to all skin chemistry, making it a sophisticated choice for anyone."
  },
  {
    id: "q2",
    question: "What is its concentration and how long does it last?",
    answer: "Velvet Bloom is formulated as an Extrait de Parfum (high concentration, 25%+ oil). This ensures pristine longevity of 8 to 12+ hours on skin and multiple days on clothing and layers of fabric."
  },
  {
    id: "q3",
    question: "How do I place an order?",
    answer: "We support fast processing via our WhatsApp helpline at +92 370 5629244. You can click on any order button on this website to instantly begin a conversation, or submit the contact forms and we will reach out within hours."
  },
  {
    id: "q4",
    question: "What is the return/exchange policy?",
    answer: "We offer a 100% satisfaction guarantee. If your purchase doesn't completely satisfy you, we offer a worry-free exchange program within 14 days of delivery. No questions asked!"
  }
];
