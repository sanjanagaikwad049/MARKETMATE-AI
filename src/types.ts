export type ViewId =
  | "dashboard"
  | "profile"
  | "products"
  | "content-studio"
  | "campaign-planner"
  | "segmentation"
  | "offers"
  | "analytics"
  | "recommendations"
  | "settings";

export type PlanTier = "Free Plan" | "Starter Plan" | "Professional Plan";

export interface BusinessProfile {
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  category: string;
  location: string;
  description: string;
  logoDataUrl: string | null;
  targetLocations: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  margin: number;
  description: string;
}

export interface CampaignItem {
  id: string;
  name: string;
  platform: string;
  status: "Active" | "Completed" | "Draft";
  estimatedReach: string;
}

export interface SavedContentItem {
  id: string;
  platform: string;
  title: string;
  preview: string;
  fullText: string;
}

export interface RecommendationItem {
  id: string;
  priority: "High Priority" | "Medium Priority" | "Low Priority";
  title: string;
  improvement: string;
  benefit: string;
  actionLabel: string;
  applied?: boolean;
}

export interface CustomerSegment {
  id: string;
  name: string;
  share: number;
  highlighted?: boolean;
  behavior: string;
  strategy: string;
}

export const DEFAULT_PROFILE: BusinessProfile = {
  businessName: "GreenLeaf Coffee & Bakery",
  ownerName: "Maya Lin",
  email: "maya@greenleafbakery.com",
  phone: "(512) 555-0194",
  category: "Café & Restaurant",
  location: "Austin, TX",
  description:
    "Neighborhood specialty coffee roastery and artisan sourdough bakery serving fresh pastries, cold brew, and weekend brunch boxes.",
  logoDataUrl: null,
  targetLocations: ["South Austin", "Zilker", "Downtown Austin"],
};

export const DEFAULT_PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    name: "Cold Brew Caramel Latte",
    category: "Beverages",
    price: 5.5,
    margin: 48,
    description: "18-hour organic cold brew with salted caramel cold foam.",
  },
  {
    id: "prod-2",
    name: "Almond Croissant",
    category: "Pastries & Bakery",
    price: 4.25,
    margin: 42,
    description: "Twice-baked laminated pastry with almond frangipane.",
  },
  {
    id: "prod-3",
    name: "Weekend Brunch Box",
    category: "Combo Boxes",
    price: 28.0,
    margin: 36,
    description: "4 pastries, 1 sourdough loaf, and 4 iced lattes.",
  },
  {
    id: "prod-4",
    name: "Iced Ceremonial Matcha",
    category: "Beverages",
    price: 6.0,
    margin: 45,
    description: "Stone-ground Uji matcha whisked over oat milk.",
  },
];

export const DEFAULT_CAMPAIGNS: CampaignItem[] = [
  {
    id: "camp-1",
    name: "Weekend Iced Matcha Promo",
    platform: "Instagram",
    status: "Active",
    estimatedReach: "12,450",
  },
  {
    id: "camp-2",
    name: "Morning Croissant Combo",
    platform: "WhatsApp",
    status: "Active",
    estimatedReach: "4,820",
  },
  {
    id: "camp-3",
    name: "Neighborhood Roastery Launch",
    platform: "Facebook",
    status: "Completed",
    estimatedReach: "18,900",
  },
];

export const DEFAULT_SAVED_CONTENT: SavedContentItem[] = [
  {
    id: "saved-1",
    platform: "Instagram",
    title: "Weekend Iced Matcha Promo",
    preview:
      "Cool down with stone-ground Uji matcha over oat milk — $6.00 all weekend...",
    fullText:
      "Cool down with stone-ground Uji matcha over oat milk — $6.00 all weekend at GreenLeaf Coffee & Bakery in South Austin!\n\n#MatchaLovers #AustinCafe #GreenLeafBakery",
  },
  {
    id: "saved-2",
    platform: "WhatsApp",
    title: "Weekend Brunch Box Pre-Order",
    preview:
      "Reply BOX to reserve your Saturday Brunch Box ($28.00) before 6 PM Friday!",
    fullText:
      "Good morning from GreenLeaf! Reply BOX to reserve your Saturday Brunch Box ($28.00 — 4 pastries, 1 sourdough loaf, 4 iced lattes) before 6 PM Friday.",
  },
];

export const DEFAULT_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: "rec-1",
    priority: "High Priority",
    title: "Low Click-Through on Midday Facebook Posts",
    improvement: "Move budget to Instagram Reels at 4 PM–7 PM.",
    benefit: "Projected +22% local profile visits.",
    actionLabel: "Apply Improvement",
  },
  {
    id: "rec-2",
    priority: "Medium Priority",
    title: "Missing Call-to-Action in WhatsApp Broadcasts",
    improvement: 'Add a 1-tap pre-order reply keyword ("BOX").',
    benefit: "Faster order conversion for repeat buyers.",
    actionLabel: "Use Template",
  },
  {
    id: "rec-3",
    priority: "Low Priority",
    title: "Expand Local Radius Targeting",
    improvement:
      "Widen targeting from 2 miles to 5 miles for weekend brunch.",
    benefit: "Reaches ~1,800 additional weekend shoppers.",
    actionLabel: "Update Radius",
  },
];

export const DEFAULT_SEGMENTS: CustomerSegment[] = [
  {
    id: "seg-1",
    name: "Frequent Buyers",
    share: 28,
    highlighted: true,
    behavior: "Visit 3+ times weekly for morning espresso.",
    strategy: "WhatsApp VIP early access & punch-card loyalty rewards.",
  },
  {
    id: "seg-2",
    name: "Local Customers",
    share: 24,
    highlighted: true,
    behavior: "Live or work within 3 miles of the storefront.",
    strategy: "Geo-fenced Instagram Stories & neighborhood flyers.",
  },
  {
    id: "seg-3",
    name: "Price-Sensitive Customers",
    share: 18,
    behavior: "Respond strongly to happy-hour bundles & seasonal discounts.",
    strategy: "Afternoon pastry + coffee combo offers.",
  },
  {
    id: "seg-4",
    name: "New Customers",
    share: 14,
    behavior: "First-time visitors discovering via social or maps.",
    strategy: "15% off first-visit welcome coupon.",
  },
  {
    id: "seg-5",
    name: "Returning Customers",
    share: 10,
    behavior: "Visit 1–2 times per month on weekends.",
    strategy: "Weekend seasonal menu highlights.",
  },
  {
    id: "seg-6",
    name: "Interested Customers",
    share: 6,
    behavior: "Follow social pages and save posts without visiting yet.",
    strategy: "Limited-time weekend tasting invite.",
  },
];
