export interface EquipmentDataType {
  _id:string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  thumbnail?: string;
  image?: string;
  previewImages: string[];

  file: {
    storageKey: string;
    fileType: string;
    fileSize: number;
    extension: string;
  };

  price: number;
  regularPrice?: number;
  discountPrice: number | null;
  availableQuantity?: number;
  rentalPrice?: number;
  rentalType?: string;
  location?: string;

  tags: string[];

  fileType: string;
  fileSize: number;

  rating: number;
  totalReviews: number;
  totalSales: number;
  reviews?: {
    name: string;
    image: string;
    rating: number;
    comment: string;
  }[];

  status: "approved" | "pending" | "rejected" | "archived";

  seller: {
    name: string;
    email: string;
    image: string;
    storeName: string;
  };
  owner?: {
    name?: string;
    email?: string;
    phone?: string;
    image?: string;
  };

  createdAt: string;
  updatedAt: string;
}

export type BookingDataType = {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage?: string;
  productSlug?: string;
  rentalPrice?: number;
  unitPrice?: number;
  rentalType?: string;
  purchaseType?: string;
  currency?: string;
  equipmentCategory?: string;
  customer: {
    userId?: string;
    name: string;
    email: string;
    image?: string;
  };
  customerName?: string;
  customerEmail?: string;
  customerImage?: string;
  owner?: {
    name: string;
    email: string;
    phone?: string;
    image?: string;
    storeName?: string;
  };
  quantity: number;
  purchaseDate?: string;
  startDate?: string;
  endDate?: string;
  phone?: string;
  deliveryAddress?: string;
  specialInstructions?: string;
  totalPrice: number;
  payment?: {
    status: string;
    transactionId: string | null;
  };
  createdAt: string;
};