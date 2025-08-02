export interface HouseType {
  value: string;
  label: string;
  basePrice: number;
  area: string;
  rooms: string;
  description: string;
  image: string;
}

export interface AdditionalOption {
  value: string;
  label: string;
  price: number;
  description: string;
  category: "foundation" | "comfort" | "energy";
  icon: any;
}
