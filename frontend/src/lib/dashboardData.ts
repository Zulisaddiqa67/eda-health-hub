
export interface DashboardOrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  requiresPrescription: boolean;
}

export type DashboardOrderStatus = "New" | "Preparing" | "Ready" | "Completed" | "Cancelled";

export interface Category {
  categoryId: string;
  categoryName: string;
  parentId: string | null;
  categoryType: string;
  description: string;
  isActive: boolean;
}

export interface DashboardOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  items: DashboardOrderItem[];
  totalAmount: number;
  status: DashboardOrderStatus;
  timestamp: string; // ISO format
  elapsedTime: string; // E.g., "5 min ago"
  address: string;
  prescriptionUrl?: string;
  customerNote?: string;
  deliveryDriver?: {
    name: string;
    phone: string;
    vehicle: string;
    photo: string;
  };
}

export interface DashboardInventoryItem {
  id: string;
  name: string;
  category: string;
  price: number;
  stockQuantity: number;
  status: "Available" | "Out of Stock";
  image: string;
  isPrescriptionRequired: boolean;
  itemType: "MEDICINE" | "PRODUCT";
  description?: string;
  fullDescription?: string;
  rating?: number;
  reviews?: number;
  usage?: string;
  sideEffects?: string;
  precautions?: string;
  pharmacyId?: string | number;
  pharmacyName?: string;
  brandName?: string;
  dosageForm?: string;
  activeSalt?: string;
}

export const mockDashboardOrders: DashboardOrder[] = [
  {
    id: "ORD-9821",
    customerName: "Koffi Kouamé",
    customerPhone: "+225 07 01 02 03",
    status: "New",
    timestamp: new Date().toISOString(),
    elapsedTime: "2 min ago",
    totalAmount: 12500,
    address: "Cocody, Riviera 3, Abidjan",
    items: [
      { id: "1", name: "Amoxicillin 500mg", quantity: 2, price: 4500, requiresPrescription: true },
      { id: "2", name: "Paracetamol Codeine", quantity: 1, price: 3500, requiresPrescription: false }
    ],
    prescriptionUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80"
  },
  {
    id: "ORD-9822",
    customerName: "N'Guessan Marie",
    customerPhone: "+225 05 55 66 77",
    status: "New",
    timestamp: new Date().toISOString(),
    elapsedTime: "8 min ago",
    totalAmount: 3200,
    address: "Plateau, Avenue Marchand",
    items: [
      { id: "3", name: "Vitamin C Tablets", quantity: 1, price: 3200, requiresPrescription: false }
    ]
  },
  {
    id: "ORD-9820",
    customerName: "Jean-Pierre Bamba",
    customerPhone: "+225 01 22 33 44",
    status: "Preparing",
    timestamp: new Date(Date.now() - 900000).toISOString(),
    elapsedTime: "15 min ago",
    totalAmount: 8400,
    address: "Marcory, Zone 4",
    items: [
      { id: "4", name: "Augmentin 625mg", quantity: 1, price: 5400, requiresPrescription: true },
      { id: "5", name: "Ibuprofen 400mg", quantity: 2, price: 1500, requiresPrescription: false }
    ],
    prescriptionUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80"
  },
  {
    id: "ORD-9819",
    customerName: "Awa Touré",
    customerPhone: "+225 07 88 99 00",
    status: "Ready",
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    elapsedTime: "30 min ago",
    totalAmount: 4500,
    address: "Yopougon, Quartier Maroc",
    items: [
      { id: "6", name: "Doliprane 1000mg", quantity: 3, price: 1500, requiresPrescription: false }
    ],
    deliveryDriver: {
      name: "Moussa Diakité",
      phone: "+225 07 44 55 66",
      vehicle: "Motorcycle (Yamaha)",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop"
    }
  }
];

export const mockDashboardInventory: DashboardInventoryItem[] = [
  {
    id: "INV-001",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    price: 1200,
    stockQuantity: 145,
    status: "Available",
    isPrescriptionRequired: false,
    itemType: "MEDICINE",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop"
  },
  {
    id: "INV-002",
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    price: 4500,
    stockQuantity: 12,
    status: "Available",
    isPrescriptionRequired: true,
    itemType: "MEDICINE",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop"
  },
  {
    id: "INV-003",
    name: "Ibuprofen 400mg",
    category: "Pain Relief",
    price: 1500,
    stockQuantity: 0,
    status: "Out of Stock",
    isPrescriptionRequired: false,
    itemType: "MEDICINE",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop"
  },
  {
    id: "INV-004",
    name: "Metformin 500mg",
    category: "Diabetes",
    price: 3800,
    stockQuantity: 89,
    status: "Available",
    isPrescriptionRequired: true,
    itemType: "MEDICINE",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=200&h=200&fit=crop"
  }
];

export const dashboardMetrics = {
  newOrders: 5,
  pendingPreparation: 12,
  dailyRevenue: 245000,
  lowStockItems: 4,
  alerts: [
    { id: "A1", type: "Urgent", message: "2 Orders approaching SLA time limit" },
    { id: "A2", type: "System", message: "Daily backup completed" }
  ]
};
