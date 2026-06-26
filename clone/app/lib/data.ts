export interface Listing {
  id: string;
  title: string;
  location: string;
  price: string;
  rating: number;
  guests: string;
  type: string;
  description: string;
  amenities: string[];
  image: string;
}

export interface RoomDetail extends Listing {
  host: string;
  hostBadge: string;
  images: string[];
  about: string;
  available: string;
  totalPrice: string;
}

export const categories = [
  {
    title: "Beachfront stays",
    subtitle: "Soak up ocean views",
    icon: "🌊",
    href: "/catalog",
  },
  {
    title: "City apartments",
    subtitle: "Live in the center",
    icon: "🏙️",
    href: "/catalog",
  },
  {
    title: "Cozy cabins",
    subtitle: "Escape to nature",
    icon: "🏕️",
    href: "/catalog",
  },
];

export const featuredListings: Listing[] = [
  {
    id: "1",
    title: "Sunlit loft near downtown",
    location: "Austin, TX",
    price: "$210/night",
    rating: 4.9,
    guests: "2 guests · 1 bedroom",
    type: "Entire loft",
    description: "Minimal design, courtyard views, and fast Wi-Fi for easy work stays.",
    amenities: ["Wi-Fi", "Kitchen", "Heating"],
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "2",
    title: "Mountain cabin with fireplace",
    location: "Aspen, CO",
    price: "$320/night",
    rating: 4.8,
    guests: "4 guests · 2 bedrooms",
    type: "Cabin",
    description: "Cozy evenings by the fire, hiking trails nearby, and bright windows.",
    amenities: ["Fireplace", "Hot tub", "Parking"],
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "3",
    title: "Studio apartment by the river",
    location: "Portland, OR",
    price: "$165/night",
    rating: 4.7,
    guests: "2 guests · Studio",
    type: "Studio",
    description: "Easy access to cafés, public transit, and waterfront walking paths.",
    amenities: ["Kitchen", "Washer", "Air conditioning"],
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
  },
];

export const searchResults: Listing[] = [
  {
    id: "4",
    title: "Modern home with garden",
    location: "San Diego, CA",
    price: "$240/night",
    rating: 4.9,
    guests: "5 guests · 3 bedrooms",
    type: "Entire home",
    description: "Bright open plan with a private backyard and flexible workspace.",
    amenities: ["Kitchen", "Parking", "Wi-Fi"],
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "5",
    title: "Quiet condo in historic district",
    location: "Savannah, GA",
    price: "$190/night",
    rating: 4.8,
    guests: "3 guests · 2 bedrooms",
    type: "Condo",
    description: "Classic charm with modern comforts near restaurants and parks.",
    amenities: ["Heating", "Washer", "Elevator"],
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "6",
    title: "Bright suite with skyline view",
    location: "Chicago, IL",
    price: "$275/night",
    rating: 4.9,
    guests: "4 guests · 2 bedrooms",
    type: "Suite",
    description: "High-floor views, concierge-style layout, and entertaining space.",
    amenities: ["Wi-Fi", "Gym", "Air conditioning"],
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  },
];

export const rooms: RoomDetail[] = [
  {
    id: "1",
    title: "Sunlit loft near downtown",
    location: "Austin, TX",
    price: "$210/night",
    rating: 4.9,
    guests: "2 guests · 1 bedroom · 1 bath",
    type: "Entire loft",
    description: "Minimal design, courtyard views, and fast Wi-Fi for easy work stays.",
    amenities: ["Wi-Fi", "Kitchen", "Heating", "Workspace"],
    host: "Avery",
    hostBadge: "Superhost",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    ],
    about:
      "This loft offers a calm downtown stay with clean lines, natural light, and a quiet courtyard. It is designed for guests who want an elevated city base without sacrificing comfort.",
    available: "Jun 28 – Jul 3",
    totalPrice: "$1,120 total",
  },
  {
    id: "2",
    title: "Mountain cabin with fireplace",
    location: "Aspen, CO",
    price: "$320/night",
    rating: 4.8,
    guests: "4 guests · 2 bedrooms · 2 baths",
    type: "Cabin",
    description: "Cozy evenings by the fire, hiking trails nearby, and bright windows.",
    amenities: ["Fireplace", "Hot tub", "Parking", "Kitchen"],
    host: "Jordan",
    hostBadge: "Superhost",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    ],
    about:
      "A warm mountainside retreat with room to unwind after a day of trails. Guests love the fireplace, open kitchen, and private deck.",
    available: "Jul 11 – Jul 16",
    totalPrice: "$1,760 total",
  },
  {
    id: "3",
    title: "Studio apartment by the river",
    location: "Portland, OR",
    price: "$165/night",
    rating: 4.7,
    guests: "2 guests · Studio · 1 bath",
    type: "Studio",
    description: "Easy access to cafés, public transit, and waterfront walking paths.",
    amenities: ["Kitchen", "Washer", "Air conditioning", "Gym"],
    host: "Mia",
    hostBadge: "Experienced host",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    ],
    about:
      "A compact, thoughtfully arranged studio with a river view and easy access to parks. Ideal for a city break with local cafés within walking distance.",
    available: "Aug 2 – Aug 7",
    totalPrice: "$990 total",
  },
  {
    id: "4",
    title: "Modern home with garden",
    location: "San Diego, CA",
    price: "$240/night",
    rating: 4.9,
    guests: "5 guests · 3 bedrooms · 2 baths",
    type: "Entire home",
    description: "Bright open plan with a private backyard and flexible workspace.",
    amenities: ["Kitchen", "Parking", "Wi-Fi", "Outdoor dining"],
    host: "Lena",
    hostBadge: "Superhost",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    ],
    about:
      "A bright home with a lush garden, fast Wi-Fi, and a calm indoor-outdoor flow. Perfect for small groups who want a peaceful base near the coast.",
    available: "Jul 5 – Jul 10",
    totalPrice: "$1,440 total",
  },
  {
    id: "5",
    title: "Quiet condo in historic district",
    location: "Savannah, GA",
    price: "$190/night",
    rating: 4.8,
    guests: "3 guests · 2 bedrooms · 1 bath",
    type: "Condo",
    description: "Classic charm with modern comforts near restaurants and parks.",
    amenities: ["Heating", "Washer", "Elevator", "Coffee maker"],
    host: "Noah",
    hostBadge: "Superhost",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    ],
    about:
      "A quiet condo that blends southern character with easy access to parks and dining. Guests appreciate the thoughtful design and cozy living room.",
    available: "Jul 20 – Jul 25",
    totalPrice: "$1,140 total",
  },
  {
    id: "6",
    title: "Bright suite with skyline view",
    location: "Chicago, IL",
    price: "$275/night",
    rating: 4.9,
    guests: "4 guests · 2 bedrooms · 2 baths",
    type: "Suite",
    description: "High-floor views, concierge-style layout, and entertaining space.",
    amenities: ["Wi-Fi", "Gym", "Air conditioning", "City view"],
    host: "Sofia",
    hostBadge: "Experienced host",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    ],
    about:
      "A modern suite with skyline views, designer finishes, and easy access to the city’s best restaurants and nightlife.",
    available: "Aug 10 – Aug 15",
    totalPrice: "$1,650 total",
  },
];
