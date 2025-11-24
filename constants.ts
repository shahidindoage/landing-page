import { Persona, Service } from './types';

export const APP_NAME = "INDOAGE";
export const LOGO_URL = "https://indoage.com/wp-content/uploads/2018/02/logo-2-1.png";

export const PERSONAS: Persona[] = [
  {
    id: 'the-mad-man',
    name: 'The Brand Strategist',
    movieReference: 'Inspired by Mad Men',
    title: 'Don D.',
    quote: "Advertising is based on one thing: happiness. And you know what happiness is? It's a verified lead.",
    description: "Smokes, drinks old fashioneds, and writes copy that hits you right in the soul. He doesn't sell features; he sells the nostalgia of what you wish you were.",
    image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=800&auto=format&fit=crop', // Moody silhouette in suit 
    color: 'amber',
    gradient: 'from-amber-900 via-black to-black',
    iconName: 'coffee'
  },
  {
    id: 'the-wolf',
    name: 'The Sales Wolf',
    movieReference: 'Inspired by Wolf of Wall Street',
    title: 'Jordan B.',
    quote: "Sell me this pen... actually, don't. Just sell me the 10x ROAS.",
    description: "High energy, aggressive, phone-throwing intensity. He treats every marketing campaign like a penny stock IPO. Pure adrenaline and hard closing.",
    image: 'https://images.pexels.com/photos/4943280/pexels-photo-4943280.jpeg', // Man in suit pointing/yelling vibe
    color: 'yellow',
    gradient: 'from-yellow-900 via-black to-black',
    iconName: 'briefcase'
  },
  {
    id: 'the-emily',
    name: 'The Social Guru',
    movieReference: 'Inspired by Emily in Paris',
    title: 'Emily C.',
    quote: "It's not just a post, darling. It's a moment. #Viral",
    description: "Slightly chaotic energy, overly fashionable, and accidentally viral. She knows hashtags, selfies, and how to make a croissant look like a lifestyle revolution.",
    image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?q=80&w=800&auto=format&fit=crop', // Fashionable woman in city
    color: 'pink',
    gradient: 'from-pink-900 via-black to-black',
    iconName: 'camera'
  },
  {
    id: 'the-oracle',
    name: 'The SEO Architect',
    movieReference: 'Inspired by The Matrix',
    title: 'Neo',
    quote: "I know Kung Fu... and the Google Algorithm.",
    description: "Sees the code falling behind the reality. He doesn't optimize websites; he hacks the simulation to ensure you rank #1. Red pill marketing strategies.",
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop', // Green binary code reflection
    color: 'green',
    gradient: 'from-green-900 via-black to-black',
    iconName: 'zap'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Comprehensive 360° campaigns including PPC, Social Media, and Email automation.',
    iconName: 'trending-up'
  },
  {
    id: 'web-dev',
    title: 'Web Design & Dev',
    description: 'Crafting award-winning, responsive websites that serve as the digital headquarters for your brand.',
    iconName: 'pen-tool'
  },
  {
    id: 'seo',
    title: 'SEO Optimization',
    description: 'Data-driven strategies to dominate search rankings and drive organic growth.',
    iconName: 'search'
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    description: 'Forging unique brand identities that resonate with audiences and stand the test of time.',
    iconName: 'users'
  }
];

export const STATS = [
  { label: "Successful Projects", value: "500+", suffix: "Delivered" },
  { label: "Client Retention", value: "98%", suffix: "Satisfaction" },
  { label: "Team Experts", value: "45+", suffix: "Creative Minds" },
  { label: "Years Experience", value: "12+", suffix: "Industry Leaders" }
];

export const PROCESS = [
  {
    step: "01",
    title: "Script & Strategy",
    subtitle: "Discovery Phase",
    description: "We dive deep into your business model, understanding your goals and target audience to build a solid foundation."
  },
  {
    step: "02",
    title: "Set Design",
    subtitle: "Web & Creative",
    description: "Our team crafts visual identities and code robust platforms tailored to your brand's unique voice."
  },
  {
    step: "03",
    title: "Action!",
    subtitle: "Go Live",
    description: "We deploy targeted campaigns across SEO, Social, and PPC channels to drive qualified traffic."
  },
  {
    step: "04",
    title: "Box Office",
    subtitle: "Analysis & ROI",
    description: "Continuous monitoring and data analysis ensure we maximize ROI and adapt to market trends."
  }
];

export const REVIEWS = [
  {
    source: "Tech Pioneer",
    rating: "★★★★★",
    quote: "IndoAge transformed our digital presence. Their web design is sleek, modern, and highly functional.",
    author: "Rajesh K., CEO"
  },
  {
    source: "Global Ventures",
    rating: "★★★★★",
    quote: "The SEO results speak for themselves. We've seen a 200% increase in organic traffic since partnering with IndoAge.",
    author: "Sarah M., Marketing Director"
  },
  {
    source: "Startup Hub",
    rating: "★★★★★",
    quote: "Professional, creative, and deadline-oriented. IndoAge is the partner you want for growth.",
    author: "Amit P., Founder"
  }
];

export const CINEMA_MARKETING = [
  {
    id: 1,
    movieTitle: "The Matrix",
    marketingConcept: "Data Analytics",
    headline: "Take the Red Pill.",
    description: "You take the blue pill, the story ends, you wake up in your bed and believe your bounce rate is fine. You take the red pill, you stay in Wonderland, and we show you how deep the conversion funnel goes.",
    image: "./Persona4.jpeg", // Matrix Code
    color: "text-green-500"
  },
  {
    id: 2,
    movieTitle: "Inception",
    marketingConcept: "Content Strategy",
    headline: "We Need To Go Deeper.",
    description: "An idea is like a virus. Resilient. Highly contagious. We plant the seed of your brand in the consumer's mind through multi-layered storytelling that feels like a dream they can't escape.",
    image: "./Persona2.jpeg", // Bending City Architecture
    color: "text-orange-500"
  },
  {
    id: 3,
    movieTitle: "The Dark Knight",
    marketingConcept: "Brand Identity",
    headline: "The Brand You Deserve.",
    description: "Because we're not the agency your brand needs right now, but the one it deserves. We're a silent guardian. A watchful protector. A Dark Knight of Digital Marketing.",
    image: "./Persona1.jpeg", // Dark City Night
    color: "text-blue-500"
  },
  {
    id: 4,
    movieTitle: "Moneyball",
    marketingConcept: "Performance Marketing",
    headline: "Adapt or Die.",
    description: "We don't buy players. We buy wins. We use statistical analysis to find undervalued keywords and audiences that competitors overlook, maximizing your budget efficiency.",
    image: "./Persona3.jpeg", // Baseball Stadium
    color: "text-yellow-500"
  }
];

export const BOLLYWOOD_MARKETING = [
  {
    id: 1,
    movieTitle: "Sholay",
    marketingConcept: "Competitor Analysis",
    headline: "Kitne Competitors The?",
    description: "Knowing your enemy is half the battle. We conduct deep market research to understand who is ruling the valley, so you can ride in and claim the treasure.",
    image: "./b1.jpeg", // Rugged terrain (Sholay vibe)
    color: "text-amber-600"
  },
  {
    id: 2,
    movieTitle: "Deewar",
    marketingConcept: "U.S.P.",
    headline: "Mere Paas Data Hai.",
    description: "They have big budgets. They have billboards. They have influencers. But what do you have? You have IndoAge Data-Driven Strategy. And Mom approved.",
    image: "./b2.jpeg", // Industrial Dock (Deewar vibe)
    color: "text-red-600"
  },
  {
    id: 3,
    movieTitle: "Baahubali",
    marketingConcept: "Scaling & Growth",
    headline: "Marketing Ko Cut-Through Karna Hoga!",
    description: "To build an empire, you need epic vision. We build campaigns with the scale, grandeur, and visual effects that make your brand the undisputed King of the Throne.",
    image: "./b3.jpeg", // Epic ancient statue
    color: "text-yellow-600"
  },
  {
    id: 4,
    movieTitle: "3 Idiots",
    marketingConcept: "Quality & Excellence",
    headline: "Chase Excellence, Success Will Follow.",
    description: "Don't just run after rankings. Strive for exceptional content and user experience. When you chase excellence, top search rankings run after you.",
    image: "./b4.jpeg", // College/Friends Group
    color: "text-blue-400"
  }
];