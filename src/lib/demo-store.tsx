import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";

export type UserRole = "maker" | "customer" | "admin";
export type ProductStatus = "Listed" | "Needs review" | "Hidden";
export type ApplicationStatus = "Pending" | "Accepted" | "Not selected";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "Active" | "Paused";
}

export interface MakerProfile {
  name: string;
  location: string;
  bio: string;
  skills: string[];
}

export interface Product {
  id: string;
  title: string;
  maker: string;
  price: number;
  category: string;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  status: ProductStatus;
}

export interface WorkOpportunity {
  id: string;
  title: string;
  requiredSkills: string[];
  budget: number;
  deadline: string;
  description: string;
  customer: string;
  location: string;
  status: "Open" | "In progress" | "Completed";
}

export interface DemoApplication {
  id: string;
  workId: string;
  makerName: string;
  proposal: string;
  status: ApplicationStatus;
}

export interface DemoReview {
  id: string;
  maker: string;
  author: string;
  message: string;
  rating: number;
}

export interface DemoState {
  user: DemoUser | null;
  profile: MakerProfile;
  products: Product[];
  works: WorkOpportunity[];
  applications: DemoApplication[];
  wishlist: string[];
  cart: string[];
  favoriteMakers: string[];
  reviews: DemoReview[];
  users: DemoUser[];
}

export interface DemoStoreValue {
  state: DemoState;
  setState: Dispatch<SetStateAction<DemoState>>;
  ready: boolean;
}

const STORAGE_KEY = "kaushalkriti-demo-v1";

export const starterProducts: Product[] = [
  {
    id: "product-laddoo",
    title: "Saffron & pistachio laddoos",
    maker: "Meera's Kitchen",
    price: 480,
    category: "Homemade Food",
    rating: 4.9,
    reviewCount: 28,
    image: "https://images.unsplash.com/photo-1605197161470-5d4b8c2c1b15?auto=format&fit=crop&w=900&q=85",
    description: "Small-batch motichoor laddoos finished with saffron, pistachio and a little extra love.",
    status: "Listed",
  },
  {
    id: "product-flowers",
    title: "Wildflower watercolor set",
    maker: "Kavita Studio",
    price: 1250,
    category: "Art & Painting",
    rating: 5.0,
    reviewCount: 16,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85",
    description: "A hand-painted pair of botanical miniatures on textured cotton paper, ready to frame.",
    status: "Listed",
  },
  {
    id: "product-knit",
    title: "Cloud-soft baby blanket",
    maker: "Asha Verma",
    price: 1850,
    category: "Knitting & Crochet",
    rating: 4.9,
    reviewCount: 21,
    image: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=900&q=85",
    description: "A breathable, hand-knitted cotton blanket in a soft natural cream shade.",
    status: "Listed",
  },
  {
    id: "product-jewelry",
    title: "Terracotta petal earrings",
    maker: "Ritu's Little Things",
    price: 690,
    category: "Handmade Jewellery",
    rating: 4.8,
    reviewCount: 34,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
    description: "Lightweight, hand-shaped terracotta earrings with a subtle floral finish.",
    status: "Listed",
  },
  {
    id: "product-bread",
    title: "Sunday sourdough loaf",
    maker: "Nisha Bakes",
    price: 360,
    category: "Baking",
    rating: 4.9,
    reviewCount: 19,
    image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=900&q=85",
    description: "Slow-fermented, naturally leavened sourdough with a crisp crust and soft crumb.",
    status: "Listed",
  },
  {
    id: "product-decor",
    title: "Handwoven table runner",
    maker: "Suma's Loom",
    price: 1420,
    category: "Home Decoration",
    rating: 4.7,
    reviewCount: 12,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
    description: "A naturally dyed cotton runner woven slowly on a small home loom.",
    status: "Needs review",
  },
];

export const starterWorks: WorkOpportunity[] = [
  {
    id: "job-crochet",
    title: "15 crochet flowers for a birthday",
    requiredSkills: ["Crochet", "Handmade gifts"],
    budget: 2400,
    deadline: "2027-01-12",
    description: "Looking for cheerful, handmade crochet flowers in sage and cream for a small birthday event.",
    customer: "Ananya Rao",
    location: "Pune, Maharashtra",
    status: "Open",
  },
  {
    id: "job-laddoos",
    title: "Need 20 homemade ladoos",
    requiredSkills: ["Homemade Food", "Indian sweets"],
    budget: 1600,
    deadline: "2027-01-08",
    description: "Fresh besan ladoos for a family puja, packed in simple gift boxes.",
    customer: "Rahul Mehta",
    location: "Jaipur, Rajasthan",
    status: "Open",
  },
  {
    id: "job-painting",
    title: "A personal handmade painting",
    requiredSkills: ["Art & Painting", "Watercolor"],
    budget: 3200,
    deadline: "2027-01-25",
    description: "A small custom botanical painting for a housewarming gift. Please share a portfolio.",
    customer: "Tara Menon",
    location: "Kochi, Kerala",
    status: "Open",
  },
  {
    id: "job-embroidery",
    title: "Embroidery work for 6 cushion covers",
    requiredSkills: ["Stitching & Tailoring", "Embroidery"],
    budget: 2800,
    deadline: "2027-02-04",
    description: "Looking for delicate hand embroidery with a simple leaf motif on cotton covers.",
    customer: "Devika S.",
    location: "Bengaluru, Karnataka",
    status: "Open",
  },
];

export function createStarterState(): DemoState {
  return {
    user: null,
    profile: {
      name: "Asha Verma",
      location: "Jaipur, Rajasthan",
      bio: "I make thoughtful, hand-knitted gifts inspired by the colors and textures of home.",
      skills: ["Knitting", "Crochet", "Handmade gifts"],
    },
    products: starterProducts.map((product) => ({ ...product })),
    works: starterWorks.map((work) => ({ ...work })),
    applications: [
      {
        id: "application-crochet",
        workId: "job-crochet",
        makerName: "Asha Verma",
        proposal: "I can make all 15 flowers by hand in the requested sage and cream palette.",
        status: "Pending",
      },
      {
        id: "application-laddoos",
        workId: "job-laddoos",
        makerName: "Meera Sharma",
        proposal: "I make fresh besan ladoos in small batches and can deliver them boxed.",
        status: "Pending",
      },
    ],
    wishlist: [],
    cart: [],
    favoriteMakers: ["Meera's Kitchen", "Kavita Studio"],
    reviews: [
      { id: "review-1", maker: "Asha Verma", author: "Nandita P.", message: "Such thoughtful work and a lovely note in the package.", rating: 5 },
      { id: "review-2", maker: "Asha Verma", author: "Priya K.", message: "Beautiful stitching and arrived right on time.", rating: 5 },
    ],
    users: [
      { id: "user-asha", name: "Asha Verma", email: "asha@example.com", role: "maker", status: "Active" },
      { id: "user-meera", name: "Meera Sharma", email: "meera@example.com", role: "maker", status: "Active" },
      { id: "user-ananya", name: "Ananya Rao", email: "ananya@example.com", role: "customer", status: "Active" },
    ],
  };
}

function restoreDemoState(): DemoState {
  const starter = createStarterState();
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return starter;
    const parsed = JSON.parse(stored) as Partial<DemoState>;
    return {
      ...starter,
      ...parsed,
      profile: { ...starter.profile, ...parsed.profile },
      products: Array.isArray(parsed.products) ? parsed.products : starter.products,
      works: Array.isArray(parsed.works) ? parsed.works : starter.works,
      applications: Array.isArray(parsed.applications) ? parsed.applications : starter.applications,
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : starter.wishlist,
      cart: Array.isArray(parsed.cart) ? parsed.cart : starter.cart,
      favoriteMakers: Array.isArray(parsed.favoriteMakers) ? parsed.favoriteMakers : starter.favoriteMakers,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : starter.reviews,
      users: Array.isArray(parsed.users) ? parsed.users : starter.users,
    };
  } catch {
    return starter;
  }
}

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(createStarterState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(restoreDemoState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [ready, state]);

  return <DemoStoreContext.Provider value={{ state, setState, ready }}>{children}</DemoStoreContext.Provider>;
}

export function useDemoStore(): DemoStoreValue {
  const value = useContext(DemoStoreContext);
  if (!value) throw new Error("useDemoStore must be used inside DemoStoreProvider");
  return value;
}

export function formatRupees(amount: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

export function createDemoId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}`;
}