const productCategories = [
  {
    id: "1",
    name: "Interior Emulsions",
    slug: "interior",
    description: "Transform your interiors with our premium range of washable, long-lasting emulsion paints offering superior coverage and vibrant shades.",
    image: "/assets/generated/nerolac-hero.dim_1400x700.jpg",
    productCount: 48,
    colors: ["#D4A5A5", "#A8B5A0", "#4A6FA5", "#F5E6C8", "#C9A96E"]
  },
  {
    id: "2",
    name: "Exterior Finishes",
    slug: "exterior",
    description: "Weather-resistant exterior paints engineered to protect and beautify your home's facade through harsh Indian climates.",
    image: "/assets/generated/nerolac-hero.dim_1400x700.jpg",
    productCount: 36,
    colors: ["#8B9E77", "#C4956A", "#7B8FA6", "#D6C5A0", "#A0522D"]
  },
  {
    id: "3",
    name: "Wood Coatings",
    slug: "wood",
    description: "Expert-grade stains, varnishes, and lacquers that enhance the natural beauty of wood while providing lasting protection.",
    image: "/assets/generated/nerolac-hero.dim_1400x700.jpg",
    productCount: 22,
    colors: ["#8B5E3C", "#A0735A", "#6B4423", "#C4956A", "#D4A574"]
  },
  {
    id: "4",
    name: "Specialty Effects",
    slug: "specialty",
    description: "Textured finishes, metallic effects, and designer coatings that create extraordinary surface experiences.",
    image: "/assets/generated/nerolac-hero.dim_1400x700.jpg",
    productCount: 18,
    colors: ["#B8A9C9", "#D4AF37", "#708090", "#C0A882", "#9CAF88"]
  }
];
const colorSwatches = [
  // Warm Whites & Creams
  {
    id: "c1",
    name: "Arctic White",
    hex: "#F8F5F0",
    category: "Whites",
    code: "NE 1001",
    description: "A crisp, pure white with the faintest warm undertone — the ultimate blank canvas for any interior style.",
    applications: [
      "Living rooms",
      "Bedrooms",
      "Ceilings",
      "Minimalist interiors"
    ]
  },
  {
    id: "c2",
    name: "Ivory Mist",
    hex: "#F5EDD8",
    category: "Whites",
    code: "NE 1002",
    description: "A soft ivory with warm golden undertones that creates a welcoming, luminous atmosphere in any room.",
    applications: [
      "Dining rooms",
      "Hallways",
      "Classic interiors",
      "Heritage homes"
    ]
  },
  {
    id: "c3",
    name: "Pearl Shimmer",
    hex: "#F2EBE0",
    category: "Whites",
    code: "NE 1003",
    description: "A delicate off-white reminiscent of natural pearl, adding a sophisticated softness to walls and ceilings.",
    applications: [
      "Master bedrooms",
      "Spa bathrooms",
      "Nurseries",
      "Boutique spaces"
    ]
  },
  {
    id: "c4",
    name: "Cream Silk",
    hex: "#EDE0C4",
    category: "Whites",
    code: "NE 1004",
    description: "A rich, buttery cream that works beautifully in traditional and contemporary spaces alike.",
    applications: ["Kitchens", "Family rooms", "Accent walls", "Wainscoting"]
  },
  {
    id: "c5",
    name: "Linen White",
    hex: "#FAF0E6",
    category: "Whites",
    code: "NE 1005",
    description: "Inspired by natural linen fabric, this warm white brings understated elegance to any surface.",
    applications: [
      "Home offices",
      "Studies",
      "Coastal interiors",
      "Open-plan living"
    ]
  },
  // Earthy Beiges
  {
    id: "c6",
    name: "Desert Sand",
    hex: "#D4B896",
    category: "Neutrals",
    code: "NE 2001",
    description: "Warm and earthy, this shade evokes sun-drenched desert landscapes and brings grounding warmth to interiors.",
    applications: [
      "Living rooms",
      "Feature walls",
      "Rustic interiors",
      "Mud rooms"
    ]
  },
  {
    id: "c7",
    name: "Warm Taupe",
    hex: "#C4A882",
    category: "Neutrals",
    code: "NE 2002",
    description: "A sophisticated neutral that bridges warm and cool tones, pairing effortlessly with almost any palette.",
    applications: [
      "Bedrooms",
      "Living areas",
      "Transitional spaces",
      "Retail spaces"
    ]
  },
  {
    id: "c8",
    name: "Sandstone",
    hex: "#C2956C",
    category: "Neutrals",
    code: "NE 2003",
    description: "Rich and textural, like natural sandstone, this warm neutral adds depth and character to any room.",
    applications: [
      "Entryways",
      "Dining rooms",
      "Mediterranean interiors",
      "Study nooks"
    ]
  },
  {
    id: "c9",
    name: "Parchment",
    hex: "#D9C5A0",
    category: "Neutrals",
    code: "NE 2004",
    description: "The colour of aged parchment — a refined, mellow neutral that lends warmth without weight.",
    applications: [
      "Libraries",
      "Home offices",
      "Heritage interiors",
      "Corridors"
    ]
  },
  {
    id: "c10",
    name: "Warm Clay",
    hex: "#BF9066",
    category: "Neutrals",
    code: "NE 2005",
    description: "Earthy and grounding, this clay-inspired shade adds warmth and artisanal character to spaces.",
    applications: [
      "Kitchens",
      "Casual dining",
      "Bohemian interiors",
      "Accent walls"
    ]
  },
  // Terracottas & Reds
  {
    id: "c11",
    name: "Terracotta Bloom",
    hex: "#C4614A",
    category: "Reds",
    code: "NE 3001",
    description: "Warm and earthy like sun-baked terracotta pots, bringing Mediterranean energy to any interior.",
    applications: [
      "Kitchens",
      "Outdoor walls",
      "Feature walls",
      "Bohemian interiors"
    ]
  },
  {
    id: "c12",
    name: "Dusty Rose",
    hex: "#D4A5A5",
    category: "Reds",
    code: "NE 3002",
    description: "A muted, sophisticated pink-red that adds a touch of romance without feeling overpowering.",
    applications: ["Bedrooms", "Dressing rooms", "Powder rooms", "Café spaces"]
  },
  {
    id: "c13",
    name: "Pompeii Red",
    hex: "#A8342A",
    category: "Reds",
    code: "NE 3003",
    description: "Deep and historic, inspired by the frescoes of ancient Pompeii — bold, dramatic, and timeless.",
    applications: [
      "Accent walls",
      "Dining rooms",
      "Classic interiors",
      "Studies"
    ]
  },
  {
    id: "c14",
    name: "Coral Glow",
    hex: "#E08060",
    category: "Reds",
    code: "NE 3004",
    description: "Vibrant and energising, this coral red brings tropical freshness and warmth to any room.",
    applications: [
      "Children's rooms",
      "Playful accents",
      "Summer homes",
      "Balconies"
    ]
  },
  {
    id: "c15",
    name: "Brick Lane",
    hex: "#9B4A3A",
    category: "Reds",
    code: "NE 3005",
    description: "Rich as aged brick, this deep red-brown grounds spaces with industrial warmth and depth.",
    applications: [
      "Industrial lofts",
      "Fireplaces",
      "Bar areas",
      "Accent walls"
    ]
  },
  {
    id: "c16",
    name: "Crimson Dusk",
    hex: "#B83A4A",
    category: "Reds",
    code: "NE 3006",
    description: "Passionate and striking, this deep crimson creates a dramatic focal point in any room.",
    applications: [
      "Master bedrooms",
      "Feature walls",
      "Formal dining",
      "Theatre rooms"
    ]
  },
  // Greens
  {
    id: "c17",
    name: "Olive Grove",
    hex: "#7D8C6A",
    category: "Greens",
    code: "NE 4001",
    description: "Muted and organic, this earthy olive brings the outdoors inside with natural, grounding warmth.",
    applications: ["Living rooms", "Home offices", "Entryways", "Garden rooms"]
  },
  {
    id: "c18",
    name: "Sage Whisper",
    hex: "#A8B59A",
    category: "Greens",
    code: "NE 4002",
    description: "A soft, silvery sage that whispers of herb gardens and quiet mornings — serene and restorative.",
    applications: ["Bedrooms", "Bathrooms", "Wellness spaces", "Nurseries"]
  },
  {
    id: "c19",
    name: "Forest Mist",
    hex: "#5D7A5A",
    category: "Greens",
    code: "NE 4003",
    description: "Deep and enveloping, this forest green creates a sense of lush, sheltered calm in any interior.",
    applications: ["Studies", "Libraries", "Reading nooks", "Feature walls"]
  },
  {
    id: "c20",
    name: "Mint Breeze",
    hex: "#A8C9B0",
    category: "Greens",
    code: "NE 4004",
    description: "Fresh and airy, this light mint green brings vitality and coolness to kitchens and bathrooms.",
    applications: [
      "Kitchens",
      "Bathrooms",
      "Children's rooms",
      "Coastal retreats"
    ]
  },
  {
    id: "c21",
    name: "Eucalyptus",
    hex: "#6B9080",
    category: "Greens",
    code: "NE 4005",
    description: "Inspired by eucalyptus leaves, this blue-green has a healing, spa-like quality that promotes calm.",
    applications: ["Bathrooms", "Wellness rooms", "Bedrooms", "Yoga spaces"]
  },
  {
    id: "c22",
    name: "Bottle Green",
    hex: "#3B5C44",
    category: "Greens",
    code: "NE 4006",
    description: "Rich and jewel-toned, bottle green adds opulent depth and timeless sophistication to any space.",
    applications: ["Formal rooms", "Bars", "Snooker rooms", "Luxury interiors"]
  },
  // Blues
  {
    id: "c23",
    name: "Deep Navy",
    hex: "#2B3D6B",
    category: "Blues",
    code: "NE 5001",
    description: "Classic and authoritative, deep navy commands respect and brings timeless elegance to interiors.",
    applications: [
      "Studies",
      "Living rooms",
      "Accent walls",
      "Classic interiors"
    ]
  },
  {
    id: "c24",
    name: "Sky Haze",
    hex: "#8DAEC4",
    category: "Blues",
    code: "NE 5002",
    description: "Soft as an overcast sky, this muted blue creates a calm, contemplative mood perfect for rest.",
    applications: ["Bedrooms", "Home offices", "Nurseries", "Hallways"]
  },
  {
    id: "c25",
    name: "Aegean Blue",
    hex: "#4A7B9E",
    category: "Blues",
    code: "NE 5003",
    description: "Inspired by the sparkling waters of the Aegean Sea, bringing Mediterranean freshness into your home.",
    applications: [
      "Bathrooms",
      "Kitchens",
      "Coastal interiors",
      "Feature walls"
    ]
  },
  {
    id: "c26",
    name: "Steel Blue",
    hex: "#5B7FA6",
    category: "Blues",
    code: "NE 5004",
    description: "Modern and confident, steel blue has an industrial edge softened by its smoky undertones.",
    applications: [
      "Home offices",
      "Loft spaces",
      "Modern interiors",
      "Accent walls"
    ]
  },
  {
    id: "c27",
    name: "Ocean Mist",
    hex: "#7098B8",
    category: "Blues",
    code: "NE 5005",
    description: "The gentle blue-grey of sea mist at dawn — peaceful, open, and endlessly calming.",
    applications: [
      "Living rooms",
      "Beachside retreats",
      "Spa areas",
      "Open spaces"
    ]
  },
  {
    id: "c28",
    name: "Midnight Blue",
    hex: "#1A2B4A",
    category: "Blues",
    code: "NE 5006",
    description: "As deep and dramatic as a starlit midnight sky, perfect for creating moody, theatrical spaces.",
    applications: [
      "Master bedrooms",
      "Theatre rooms",
      "Formal dining",
      "Ceilings"
    ]
  },
  // Yellows & Golds
  {
    id: "c29",
    name: "Saffron Glow",
    hex: "#E8B84B",
    category: "Yellows",
    code: "NE 6001",
    description: "Warm as the afternoon sun, saffron glow energises spaces with joyful, golden radiance.",
    applications: [
      "Kitchens",
      "Dining rooms",
      "Children's rooms",
      "Accent walls"
    ]
  },
  {
    id: "c30",
    name: "Butter Cream",
    hex: "#F5E6A0",
    category: "Yellows",
    code: "NE 6002",
    description: "Pale and delicate as fresh butter, this soft yellow creates a gentle, luminous warmth.",
    applications: ["Kitchens", "Breakfast rooms", "Conservatories", "Hallways"]
  },
  {
    id: "c31",
    name: "Golden Hour",
    hex: "#D4A017",
    category: "Yellows",
    code: "NE 6003",
    description: "Captures the magic of the golden hour before sunset — rich, warm, and full of vitality.",
    applications: [
      "Accent walls",
      "Living rooms",
      "Art studios",
      "Retail displays"
    ]
  },
  {
    id: "c32",
    name: "Harvest Gold",
    hex: "#C9932A",
    category: "Yellows",
    code: "NE 6004",
    description: "Earthy and abundant, this deep gold evokes autumn harvests and cosy warmth on cold evenings.",
    applications: [
      "Dining rooms",
      "Kitchens",
      "Rustic interiors",
      "Feature walls"
    ]
  },
  {
    id: "c33",
    name: "Sunburst",
    hex: "#F0C040",
    category: "Yellows",
    code: "NE 6005",
    description: "Bold and cheerful as a summer sunburst, this vibrant yellow radiates optimism and energy.",
    applications: ["Playrooms", "Gyms", "Feature accents", "Commercial spaces"]
  },
  // Purples & Mauves
  {
    id: "c34",
    name: "Lavender Mist",
    hex: "#C5B8D4",
    category: "Purples",
    code: "NE 7001",
    description: "Soft and dreamy, this pale lavender creates a calm, romantic atmosphere ideal for rest and relaxation.",
    applications: ["Bedrooms", "Bathrooms", "Nurseries", "Meditation rooms"]
  },
  {
    id: "c35",
    name: "Amethyst",
    hex: "#9B7EB8",
    category: "Purples",
    code: "NE 7002",
    description: "Rich and gemstone-inspired, amethyst adds a touch of luxury and spiritual depth to any room.",
    applications: [
      "Feature walls",
      "Bedrooms",
      "Spiritual spaces",
      "Boutique interiors"
    ]
  },
  {
    id: "c36",
    name: "Heather",
    hex: "#B09CB4",
    category: "Purples",
    code: "NE 7003",
    description: "Soft and weathered, like heather on a Scottish moor — understated, mature, and quietly beautiful.",
    applications: [
      "Living rooms",
      "Master bedrooms",
      "Transitional interiors",
      "Reading rooms"
    ]
  },
  {
    id: "c37",
    name: "Mauve Blush",
    hex: "#C4A0A0",
    category: "Purples",
    code: "NE 7004",
    description: "A gentle mauve-pink blend that is effortlessly sophisticated — contemporary yet timeless.",
    applications: [
      "Bedrooms",
      "Powder rooms",
      "Dressing areas",
      "Feminine spaces"
    ]
  },
  {
    id: "c38",
    name: "Plum Dusk",
    hex: "#7B4F7A",
    category: "Purples",
    code: "NE 7005",
    description: "Deep and dramatic as a plum-coloured dusk sky, creating bold, sensual interior statements.",
    applications: [
      "Master bedrooms",
      "Dining rooms",
      "Theatre rooms",
      "Formal spaces"
    ]
  },
  // Grays & Charcoals
  {
    id: "c39",
    name: "Dove Gray",
    hex: "#B8B8B0",
    category: "Grays",
    code: "NE 8001",
    description: "The softest of grays, with a warm feather-like quality that flatters every architectural style.",
    applications: [
      "Living rooms",
      "Hallways",
      "Bedrooms",
      "Minimalist interiors"
    ]
  },
  {
    id: "c40",
    name: "Slate",
    hex: "#8E9196",
    category: "Grays",
    code: "NE 8002",
    description: "Cool and composed, slate gray brings a quiet urban sophistication to modern interiors.",
    applications: [
      "Kitchens",
      "Bathrooms",
      "Modern offices",
      "Industrial interiors"
    ]
  },
  {
    id: "c41",
    name: "Ash",
    hex: "#A0A098",
    category: "Grays",
    code: "NE 8003",
    description: "A muted, dusty gray with warm undertones — the ideal neutral for pairing with rich accent colours.",
    applications: [
      "Hallways",
      "Living areas",
      "Transitional spaces",
      "Modern homes"
    ]
  },
  {
    id: "c42",
    name: "Charcoal",
    hex: "#4A4A4A",
    category: "Grays",
    code: "NE 8004",
    description: "Bold and anchoring, charcoal creates dramatic contrast and adds weight to interiors with ease.",
    applications: [
      "Feature walls",
      "Ceilings",
      "Industrial lofts",
      "Bold interiors"
    ]
  },
  {
    id: "c43",
    name: "Graphite",
    hex: "#5C5C60",
    category: "Grays",
    code: "NE 8005",
    description: "The grey of pencil marks and city streets — creative, urban, and endlessly versatile.",
    applications: [
      "Studios",
      "Creative offices",
      "Urban interiors",
      "Feature walls"
    ]
  },
  {
    id: "c44",
    name: "Pebble",
    hex: "#9A9692",
    category: "Grays",
    code: "NE 8006",
    description: "Smooth as a river pebble, this natural gray has organic warmth that makes spaces feel settled and calm.",
    applications: ["Bedrooms", "Bathrooms", "Spa interiors", "Natural homes"]
  },
  // Browns & Wood Tones
  {
    id: "c45",
    name: "Caramel",
    hex: "#A06030",
    category: "Browns",
    code: "NE 9001",
    description: "Warm and indulgent as freshly-made caramel, this rich brown brings sweetness and depth.",
    applications: ["Kitchens", "Dining rooms", "Cosy retreats", "Accent walls"]
  },
  {
    id: "c46",
    name: "Mocha",
    hex: "#6B4226",
    category: "Browns",
    code: "NE 9002",
    description: "Deep and roasted like a perfect mocha coffee — grounding and sophisticated for bold interiors.",
    applications: ["Living rooms", "Home bars", "Feature walls", "Study rooms"]
  },
  {
    id: "c47",
    name: "Cinnamon",
    hex: "#884822",
    category: "Browns",
    code: "NE 9003",
    description: "Spiced and aromatic in tone, cinnamon brings warmth, energy, and earthiness to any room.",
    applications: ["Kitchens", "Spice rooms", "Rustic cabins", "Accent walls"]
  },
  {
    id: "c48",
    name: "Espresso",
    hex: "#3C2010",
    category: "Browns",
    code: "NE 9004",
    description: "As dark and concentrated as a double espresso — a powerful, grounding near-black brown.",
    applications: [
      "Feature walls",
      "Libraries",
      "Dramatic interiors",
      "Ceilings"
    ]
  },
  {
    id: "c49",
    name: "Toffee",
    hex: "#B0743A",
    category: "Browns",
    code: "NE 9005",
    description: "Sweet and chewy like homemade toffee, this golden-brown brings joy and warmth to family spaces.",
    applications: [
      "Family rooms",
      "Children's areas",
      "Warm interiors",
      "Feature accents"
    ]
  },
  {
    id: "c50",
    name: "Sienna",
    hex: "#A0522D",
    category: "Browns",
    code: "NE 9006",
    description: "Named for the Tuscan earth pigment, raw sienna brings artistic warmth and timeless Italian character.",
    applications: [
      "Art studios",
      "Mediterranean interiors",
      "Dining rooms",
      "Accent walls"
    ]
  },
  // Teals & Aquas
  {
    id: "c51",
    name: "Teal Ocean",
    hex: "#2E8B8B",
    category: "Teals",
    code: "NE 10001",
    description: "Deep and immersive as the open ocean, this rich teal creates spaces that feel alive and invigorating.",
    applications: ["Bathrooms", "Feature walls", "Pool areas", "Coastal homes"]
  },
  {
    id: "c52",
    name: "Aqua Fresh",
    hex: "#60B0A8",
    category: "Teals",
    code: "NE 10002",
    description: "Light and refreshing as a clear mountain spring, this aqua adds vitality and clarity to any space.",
    applications: [
      "Kitchens",
      "Bathrooms",
      "Children's rooms",
      "Tropical interiors"
    ]
  },
  {
    id: "c53",
    name: "Turquoise",
    hex: "#40A0A8",
    category: "Teals",
    code: "NE 10003",
    description: "Bold and jewel-bright, turquoise brings global artisan flair and tropical energy to any interior.",
    applications: [
      "Accent walls",
      "Bohemian interiors",
      "Patios",
      "Creative spaces"
    ]
  },
  {
    id: "c54",
    name: "Peacock Blue",
    hex: "#1A7A8A",
    category: "Teals",
    code: "NE 10004",
    description: "As iridescent and majestic as a peacock's plumage — this deep blue-green commands attention.",
    applications: [
      "Feature walls",
      "Formal rooms",
      "Luxury interiors",
      "Accent furniture"
    ]
  },
  {
    id: "c55",
    name: "Jade",
    hex: "#5A9E8A",
    category: "Teals",
    code: "NE 10005",
    description: "Precious and serene like the ancient stone, jade green brings prosperity and calm to living spaces.",
    applications: [
      "Living rooms",
      "Meditation rooms",
      "Wellness spaces",
      "Zen interiors"
    ]
  }
];
const colorCategories = [
  "All",
  "Whites",
  "Neutrals",
  "Reds",
  "Greens",
  "Blues",
  "Yellows",
  "Purples",
  "Grays",
  "Browns",
  "Teals"
];
const services = [
  {
    id: "s1",
    title: "Nerolac Colour Advisor",
    description: "Our expert colour advisors help you choose the perfect palette for your space, combining aesthetics with the right paint products for lasting results.",
    icon: "Palette",
    features: [
      "Free home consultation",
      "Digital room visualisation",
      "Expert colour matching",
      "Product recommendations"
    ],
    cta: "Book a Consultation"
  },
  {
    id: "s2",
    title: "Nerolac Painting Service",
    description: "End-to-end professional painting service with trained applicators who deliver flawless finishes on time with guaranteed workmanship.",
    icon: "PaintBucket",
    features: [
      "Trained & certified painters",
      "Surface preparation included",
      "Warranty on workmanship",
      "Post-service cleanup"
    ],
    cta: "Get a Quote"
  },
  {
    id: "s3",
    title: "Colour on Wall Technology",
    description: "Visualise over 1900+ colours on your actual walls before you paint, using our proprietary augmented reality paint simulation tool.",
    icon: "Smartphone",
    features: [
      "AR-powered visualisation",
      "1900+ shade library",
      "Real-time preview",
      "Share with family & friends"
    ],
    cta: "Try Now"
  },
  {
    id: "s4",
    title: "Waterproofing Solutions",
    description: "Comprehensive waterproofing services for terrace, bathroom, and underground structures, protecting your property from water damage permanently.",
    icon: "Droplets",
    features: [
      "Terrace waterproofing",
      "Bathroom waterproofing",
      "Underground tanking",
      "10-year warranty available"
    ],
    cta: "Learn More"
  }
];
const paintProducts = [
  // Interior Emulsions
  {
    id: "p1",
    name: "Nerolac Impressions HD+",
    categoryId: "interior",
    price: 420,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 420 },
      { volume: "4 Litres", price: 1580 },
      { volume: "10 Litres", price: 3750 },
      { volume: "20 Litres", price: 7200 }
    ],
    sku: "NIL-HD-INT-01",
    description: "Ultra-premium interior emulsion with Diamond Shine technology. Offers exceptional washability, superior coverage and vibrant shades that last up to 10 years.",
    coverage: "120–140 sq. ft. per litre (two coats)",
    finish: "glossy",
    inStock: true,
    featuredColors: ["#F8F5F0", "#EDE0C4", "#D4A5A5", "#A8B59A", "#8DAEC4"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Impressions-HD.png"
  },
  {
    id: "p2",
    name: "Nerolac Excel Total",
    categoryId: "interior",
    price: 285,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 285 },
      { volume: "4 Litres", price: 1080 },
      { volume: "10 Litres", price: 2600 },
      { volume: "20 Litres", price: 4950 }
    ],
    sku: "NIL-EXT-INT-02",
    description: "Advanced acrylic emulsion with anti-bacterial and anti-fungal properties. 7-year performance guarantee with excellent hiding power.",
    coverage: "110–130 sq. ft. per litre (two coats)",
    finish: "satin",
    inStock: true,
    featuredColors: ["#F5EDD8", "#D4B896", "#C4A882", "#7D8C6A", "#4A7B9E"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Excel-Total.png"
  },
  {
    id: "p3",
    name: "Nerolac Suraksha Acrylic",
    categoryId: "interior",
    price: 175,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 175 },
      { volume: "4 Litres", price: 660 },
      { volume: "10 Litres", price: 1550 },
      { volume: "20 Litres", price: 2950 }
    ],
    sku: "NIL-SUR-INT-03",
    description: "Smooth, even finish with good opacity. Ideal for ceilings and secondary rooms. Easy to apply with brush, roller, or spray.",
    coverage: "100–120 sq. ft. per litre (two coats)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#FAF0E6", "#F2EBE0", "#EDE0C4", "#D9C5A0", "#BF9066"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Beauty-Gold-Washable.png"
  },
  {
    id: "p4",
    name: "Nerolac Primer Plus Interior",
    categoryId: "interior",
    price: 140,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 140 },
      { volume: "4 Litres", price: 530 },
      { volume: "10 Litres", price: 1250 }
    ],
    sku: "NIL-PRI-INT-04",
    description: "High-build interior primer with excellent adhesion. Fills minor surface imperfections and ensures uniform topcoat absorption for a flawless finish.",
    coverage: "90–110 sq. ft. per litre (single coat)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#F8F5F0"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Naturex.png"
  },
  // Exterior Finishes
  {
    id: "p5",
    name: "Nerolac Excel Weather Shield",
    categoryId: "exterior",
    price: 350,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 350 },
      { volume: "4 Litres", price: 1320 },
      { volume: "10 Litres", price: 3100 },
      { volume: "20 Litres", price: 5900 }
    ],
    sku: "NIL-EWS-EXT-05",
    description: "All-weather exterior paint with 100% waterproofing. UV resistant formula protects against harsh Indian summers, monsoons, and extreme temperature variation.",
    coverage: "90–110 sq. ft. per litre (two coats)",
    finish: "satin",
    inStock: true,
    featuredColors: ["#8B9E77", "#C4956A", "#7B8FA6", "#D6C5A0", "#A0522D"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Excel-Everlast.png"
  },
  {
    id: "p6",
    name: "Nerolac Superkote Exterior",
    categoryId: "exterior",
    price: 210,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 210 },
      { volume: "4 Litres", price: 790 },
      { volume: "10 Litres", price: 1850 },
      { volume: "20 Litres", price: 3500 }
    ],
    sku: "NIL-SKE-EXT-06",
    description: "Economy exterior emulsion with reliable weatherproofing. Ideal for boundary walls, outhouses and industrial facades with consistent colour retention.",
    coverage: "80–100 sq. ft. per litre (two coats)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#9B4A3A", "#5D7A5A", "#4A6FA5", "#C4956A"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Suraksha-Plus.png"
  },
  {
    id: "p7",
    name: "Nerolac Texture Rich Exterior",
    categoryId: "exterior",
    price: 490,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 490 },
      { volume: "4 Litres", price: 1860 },
      { volume: "10 Litres", price: 4400 }
    ],
    sku: "NIL-TRE-EXT-07",
    description: "Thick, textured exterior coat that hides cracks up to 1.5mm and gives a designer stucco-style finish. Excellent substrate adhesion on concrete and plaster.",
    coverage: "50–70 sq. ft. per litre (single textured coat)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#D6C5A0", "#BF9066", "#C4956A", "#8B9E77"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Excel-Mica-Marble.png"
  },
  {
    id: "p8",
    name: "Nerolac Satin Luxury Exterior",
    categoryId: "exterior",
    price: 540,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 540 },
      { volume: "4 Litres", price: 2050 },
      { volume: "10 Litres", price: 4800 },
      { volume: "20 Litres", price: 9100 }
    ],
    sku: "NIL-SLE-EXT-08",
    description: "Premium silk-satin exterior finish for luxury bungalows and villas. Exceptional dirt resistance with self-cleaning properties during monsoon.",
    coverage: "100–120 sq. ft. per litre (two coats)",
    finish: "semi-gloss",
    inStock: false,
    featuredColors: ["#F5EDD8", "#D6C5A0", "#7B8FA6", "#5D7A5A"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Excel-Top-Guard.png"
  },
  // Wood Coatings
  {
    id: "p9",
    name: "Nerolac PU Gloss Wood Finish",
    categoryId: "wood",
    price: 680,
    priceUnit: "per litre",
    sizes: [
      { volume: "0.5 Litre", price: 360 },
      { volume: "1 Litre", price: 680 },
      { volume: "4 Litres", price: 2580 }
    ],
    sku: "NIL-PUG-WOD-09",
    description: "Two-component polyurethane gloss lacquer that gives an extremely hard, clear, glass-like finish on timber. Resistant to abrasion, chemicals, and moisture.",
    coverage: "180–220 sq. ft. per litre (two coats)",
    finish: "glossy",
    inStock: true,
    featuredColors: ["#8B5E3C", "#A0735A", "#C4956A", "#D4A574"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/PU-Lacquer.png"
  },
  {
    id: "p10",
    name: "Nerolac Satin Wood Enamel",
    categoryId: "wood",
    price: 390,
    priceUnit: "per litre",
    sizes: [
      { volume: "0.5 Litre", price: 205 },
      { volume: "1 Litre", price: 390 },
      { volume: "4 Litres", price: 1480 }
    ],
    sku: "NIL-SWE-WOD-10",
    description: "Alkyd-based satin enamel for doors, windows, furniture and trim. Provides a smooth, mid-sheen finish that's easy to clean and long-lasting.",
    coverage: "150–180 sq. ft. per litre (two coats)",
    finish: "satin",
    inStock: true,
    featuredColors: ["#F8F5F0", "#E8E0D5", "#8B5E3C", "#6B4423"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Wonderwood.png"
  },
  {
    id: "p11",
    name: "Nerolac Teak Wood Stain",
    categoryId: "wood",
    price: 320,
    priceUnit: "per litre",
    sizes: [
      { volume: "0.5 Litre", price: 170 },
      { volume: "1 Litre", price: 320 },
      { volume: "4 Litres", price: 1220 }
    ],
    sku: "NIL-TWS-WOD-11",
    description: "Oil-based penetrating stain that enhances natural wood grain. Available in 12 wood tones — from pale ash to rich wenge. UV-resistant and water repellent.",
    coverage: "200–250 sq. ft. per litre (one coat)",
    finish: "satin",
    inStock: true,
    featuredColors: ["#8B5E3C", "#A0735A", "#C4956A", "#6B4423"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Wonderwood.png"
  },
  {
    id: "p12",
    name: "Nerolac NC Matt Lacquer",
    categoryId: "wood",
    price: 450,
    priceUnit: "per litre",
    sizes: [
      { volume: "0.5 Litre", price: 240 },
      { volume: "1 Litre", price: 450 },
      { volume: "4 Litres", price: 1700 }
    ],
    sku: "NIL-NCM-WOD-12",
    description: "Nitrocellulose-based flat-matt lacquer for furniture factories and artisans. Ultra-fast drying, reversible, sandable finish. Ideal for MDF and hardwoods.",
    coverage: "160–200 sq. ft. per litre (two coats)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#8B5E3C", "#D4A574", "#6B4423"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/PU-Lacquer.png"
  },
  // Specialty Effects
  {
    id: "p13",
    name: "Nerolac Royale Aspira Texture",
    categoryId: "specialty",
    price: 850,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 850 },
      { volume: "4 Litres", price: 3200 },
      { volume: "10 Litres", price: 7800 }
    ],
    sku: "NIL-RAT-SPC-13",
    description: "Designer interior texture paint creating stunning raised patterns and 3D effects. Over 30 pattern tools available. Transforms ordinary walls into artwork.",
    coverage: "40–60 sq. ft. per litre (textured application)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#C0A882", "#D4B896", "#BF9066", "#D4AF37"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Impressions-Sheen.png"
  },
  {
    id: "p14",
    name: "Nerolac Metallic Gold Sheen",
    categoryId: "specialty",
    price: 1200,
    priceUnit: "per litre",
    sizes: [
      { volume: "0.5 Litre", price: 640 },
      { volume: "1 Litre", price: 1200 },
      { volume: "4 Litres", price: 4600 }
    ],
    sku: "NIL-MGS-SPC-14",
    description: "Luxurious metallic paint with real mica particles for a genuine gold or silver shimmer. Weather-resistant formula also suitable for exterior accent features.",
    coverage: "80–100 sq. ft. per litre (two coats)",
    finish: "glossy",
    inStock: true,
    featuredColors: ["#D4AF37", "#C9932A", "#B8A9C9"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Impressions-24-Carat.png"
  },
  {
    id: "p15",
    name: "Nerolac Velvet Touch Suede",
    categoryId: "specialty",
    price: 780,
    priceUnit: "per litre",
    sizes: [
      { volume: "1 Litre", price: 780 },
      { volume: "4 Litres", price: 2960 },
      { volume: "10 Litres", price: 7200 }
    ],
    sku: "NIL-VTS-SPC-15",
    description: "Suede-effect decorative paint with a tactile, fabric-like finish. Ultra-low reflectivity creates depth and luxury. Ideal for feature walls and hotel lobbies.",
    coverage: "60–80 sq. ft. per litre (two coats)",
    finish: "matte",
    inStock: true,
    featuredColors: ["#9CAF88", "#B8A9C9", "#708090", "#C0A882"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Beauty-Smooth-Finish.png"
  },
  {
    id: "p16",
    name: "Nerolac Chalk Effect Décor",
    categoryId: "specialty",
    price: 620,
    priceUnit: "per litre",
    sizes: [
      { volume: "0.5 Litre", price: 330 },
      { volume: "1 Litre", price: 620 },
      { volume: "4 Litres", price: 2350 }
    ],
    sku: "NIL-CED-SPC-16",
    description: "Ultra-flat, chalk-finish paint inspired by Scandinavian design. Re-distressable and wax-topcoatable for shabby chic, farmhouse and minimalist aesthetics.",
    coverage: "70–90 sq. ft. per litre (two coats)",
    finish: "matte",
    inStock: false,
    featuredColors: ["#F8F5F0", "#A8B59A", "#C5B8D4", "#9CAF88"],
    image: "https://www.nerolac.com/sites/default/files/2023-09/Impressions-24-Carat.png"
  }
];
const stores = [
  {
    id: "st1",
    name: "Nerolac Colour World — Bandra",
    address: "14, Linking Road, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    pinCode: "400050",
    phone: "+91 22 2655 1234",
    email: "bandra@nerolac.com",
    hours: "Mon–Sat: 9am–8pm, Sun: 10am–6pm",
    lat: 19.0596,
    lng: 72.8295,
    type: "flagship"
  },
  {
    id: "st2",
    name: "Nerolac Colour Studio — Connaught Place",
    address: "Block A, Connaught Place",
    city: "New Delhi",
    state: "Delhi",
    pinCode: "110001",
    phone: "+91 11 2341 5678",
    email: "cp@nerolac.com",
    hours: "Mon–Sat: 9am–8pm, Sun: 10am–6pm",
    lat: 28.6315,
    lng: 77.2167,
    type: "flagship"
  },
  {
    id: "st3",
    name: "Nerolac Dealer — Indiranagar",
    address: "100 Feet Road, Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    pinCode: "560038",
    phone: "+91 80 4112 2345",
    hours: "Mon–Sat: 9:30am–7:30pm",
    lat: 12.9716,
    lng: 77.6412,
    type: "dealer"
  },
  {
    id: "st4",
    name: "Nerolac Colour World — Anna Nagar",
    address: "2nd Avenue, Anna Nagar",
    city: "Chennai",
    state: "Tamil Nadu",
    pinCode: "600040",
    phone: "+91 44 2628 9012",
    email: "annanagar@nerolac.com",
    hours: "Mon–Sat: 9am–8pm, Sun: 10am–5pm",
    lat: 13.0827,
    lng: 80.2707,
    type: "flagship"
  },
  {
    id: "st5",
    name: "Nerolac Express — Banjara Hills",
    address: "Road No. 12, Banjara Hills",
    city: "Hyderabad",
    state: "Telangana",
    pinCode: "500034",
    phone: "+91 40 2354 3456",
    hours: "Mon–Sat: 9am–7pm",
    lat: 17.4126,
    lng: 78.4484,
    type: "express"
  },
  {
    id: "st6",
    name: "Nerolac Dealer — Alipore",
    address: "5, Alipore Road",
    city: "Kolkata",
    state: "West Bengal",
    pinCode: "700027",
    phone: "+91 33 2479 7890",
    hours: "Mon–Sat: 9:30am–7pm",
    lat: 22.5354,
    lng: 88.328,
    type: "dealer"
  },
  {
    id: "st7",
    name: "Nerolac Colour World — Koregaon Park",
    address: "Lane 7, Koregaon Park",
    city: "Pune",
    state: "Maharashtra",
    pinCode: "411001",
    phone: "+91 20 2613 1234",
    email: "koregaon@nerolac.com",
    hours: "Mon–Sat: 9am–8pm, Sun: 10am–6pm",
    lat: 18.5362,
    lng: 73.894,
    type: "flagship"
  },
  {
    id: "st8",
    name: "Nerolac Express — Vastrapur",
    address: "Vastrapur Lake Road",
    city: "Ahmedabad",
    state: "Gujarat",
    pinCode: "380015",
    phone: "+91 79 2683 5678",
    hours: "Mon–Sat: 9am–7:30pm",
    lat: 23.0225,
    lng: 72.5714,
    type: "express"
  },
  {
    id: "st9",
    name: "Nerolac Dealer — Hazratganj",
    address: "Hazratganj Market, MG Road",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pinCode: "226001",
    phone: "+91 522 2620 9012",
    hours: "Mon–Sat: 10am–7pm",
    lat: 26.8467,
    lng: 80.9462,
    type: "dealer"
  },
  {
    id: "st10",
    name: "Nerolac Colour Studio — Sector 17",
    address: "Sector 17, City Centre",
    city: "Chandigarh",
    state: "Punjab",
    pinCode: "160017",
    phone: "+91 172 2703 4567",
    email: "sector17@nerolac.com",
    hours: "Mon–Sat: 9:30am–7:30pm, Sun: 10am–5pm",
    lat: 30.7409,
    lng: 76.7839,
    type: "dealer"
  },
  {
    id: "st11",
    name: "Nerolac Express — Malviya Nagar",
    address: "Main Market, Malviya Nagar",
    city: "Jaipur",
    state: "Rajasthan",
    pinCode: "302017",
    phone: "+91 141 2524 5678",
    hours: "Mon–Sat: 9am–7pm",
    lat: 26.9124,
    lng: 75.7873,
    type: "express"
  },
  {
    id: "st12",
    name: "Nerolac Dealer — Aundh",
    address: "Aundh Road, near ITI",
    city: "Pune",
    state: "Maharashtra",
    pinCode: "411007",
    phone: "+91 20 2588 7890",
    hours: "Mon–Sat: 9am–7pm",
    lat: 18.559,
    lng: 73.8081,
    type: "dealer"
  }
];
export {
  colorCategories as a,
  stores as b,
  colorSwatches as c,
  paintProducts as d,
  productCategories as p,
  services as s
};
