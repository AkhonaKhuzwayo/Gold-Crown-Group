export interface FXPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  duration: string;
  popular?: boolean;
}

export interface EggBatch {
  id: string;
  name: string;
  trays: number;
  eggCount: number;
  price: number;
  description: string;
  popular?: boolean;
}

export interface FXClient {
  id: string;
  name: string;
  email: string;
  phone: string;
  password?: string;
  experienceLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  wantsMentorship: boolean;
  packageId: string;
  packageName: string;
  goals?: string;
  amountPaid: number;
  status: 'Paid' | 'Account Created — Pending Payment';
  date: string;
}

export interface EggOrder {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  batchId: string;
  batchName: string;
  quantity: number;
  totalPrice: number;
  fulfillmentType: 'Delivery' | 'Collection';
  address: string;
  status: 'Pending' | 'Out for Delivery' | 'Delivered';
  date: string;
}

export interface PricingSettings {
  fxPackages: Record<string, number>;
  eggBatches: Record<string, number>;
}
