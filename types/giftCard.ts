export type GirtCardInfo = {
  name: string;
  price: string;
  value: string;
  charge_service_tax: number;
  occasions_id: number;
  service_expiration_time: number;
  terms_and_condition: string;
  occasion_images: number;
  available_online: number;
  status: number;
  services: number[];
  giftcard_id?: string | number
};

export type GirtCardResponse = {
  status: boolean;
  message: string;
} & {
  errors: string | Record<string, unknown>;
} & { data: GirtCardData[] };

export type GirtCardData = {
  id: number;
  name: string;
  price: string;
  value: string;
  charge_service_tax: number;
  occasions_id: number;
  service_expiration_time: string;
  terms_and_condition: string;
  occasion_images: string;
  available_online: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  services: Service[];
};

export type Service = {
  id: number;
  name: string;
  slug: string;
  category_id: number;
  image: string;
  description: string;
  status: number;
  enable_online_booking: number;
  charge_tax: number;
  has_resource_enable: number;
  created_at: Date;
  updated_at: Date;
  type: string;
  pivot: Pivot;
};

export type Pivot = {
  giftcard_id: number;
  service_id: string;
};

export type Occasion = {
  id:         number;
  name:       string;
  status:     string;
  created_at: null;
  updated_at: null;
  image:      OccasionImage[];
}

export type OccasionImage = {
  id:           number;
  occasions_id: number;
  urls:         string;
  created_at:   null;
  updated_at:   null;
}
