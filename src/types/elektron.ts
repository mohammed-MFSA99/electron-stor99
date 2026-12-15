export type ProductCategory =
  | "لوحات تحكم"
  | "حساسات"
  | "شاشات"
  | "مقاومات"
  | "مصادر طاقة";

export interface ProductSpecs {
  voltage: string;
  interface: string;
  type: string;
  extra_detail: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price_usd: number;
  previous_price_usd?: number;
  description?: string;
  specs: ProductSpecs;
  safety_note: string;
  image_url: string;
  in_stock: boolean;
  rating: number;
}

export interface PresetItem {
  product_id: string;
  quantity: number;
  role: string;
}

export interface SpecialItem {
  name: string;
  reason: string;
  estimated_usd?: number;
}

export interface WiringStep {
  from_part: string;
  from_pin: string;
  to_part: string;
  to_pin: string;
  note?: string;
}

export interface Preset {
  id: string;
  title: string;
  prompt: string;
  level: string;
  summary: string;
  items: PresetItem[];
  special_items: SpecialItem[];
  wiring_map: WiringStep[];
  safety_warning: string;
}

export interface AssemblerResponse {
  clarification_question?: string;
  title: string;
  summary: string;
  is_verified_preset: boolean;
  needs_review: boolean;
  items: PresetItem[];
  special_items: SpecialItem[];
  wiring_map: WiringStep[];
  safety_warning: string;
  total_usd: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface SavedProject {
  id: string;
  user_id: string;
  title: string;
  prompt: string;
  bundle_data: AssemblerResponse;
  total_usd: number;
  created_at: string;
}
