export interface EquipmentDataType {
  _id:string;
  name: string;
  slug: string;
  category: string;
  shortDescription: string;
  description: string;
  thumbnail: string;
  previewImages: string[];

  file: {
    storageKey: string;
    fileType: string;
    fileSize: number;
    extension: string;
  };

  price: number;
  regularPrice: number;
  discountPrice: number | null;

  tags: string[];

  fileType: string;
  fileSize: number;

  rating: number;
  totalReviews: number;
  totalSales: number;

  status: "approved" | "pending" | "rejected" | "archived";

  seller: {
    name: string;
    email: string;
    image: string;
    storeName: string;
  };

  createdAt: string;
  updatedAt: string;
}

export type BookingDataType = {

  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage: string;
  rentalPrice: number;
  rentalType: string;
  equipmentCategory?: string;
  customer: {
    name: string;
    email: string;
    image?: string;
  };
  owner: {
    name: string;
    email: string;
    phone: string;
    image: string;
  };


  quantity: number;
  startDate: string;
  endDate: string;
  phone: string;
  deliveryAddress: string;
  specialInstructions: string;
  totalPrice: number;
  payment: {
    status: string;
    transactionId: string | null;
  };
  createdAt: string;
};