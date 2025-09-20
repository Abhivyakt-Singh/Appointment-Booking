export type Services = {
  id: number;
  name: string;
  slug: string;
  image: string;
  color: string;
  description: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  services: TService[];
}[];

export type PriceOption = {
  id: number;
  service_id: number;
  name: string;
  has_processing_time: number;
  duration: string;
  setup_time: string;
  processing_time: string;
  finish_time: string;
  buffer_time_type: string;
  buffer_time: string;
  price_type: string;
  price: number;
  created_at: Date;
  updated_at: Date;
  type: string;
  fullName: string;
  service: TService;
};

export type TService = {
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
  locations?: Location[];
  price_options?: PriceOption[];
  staffs?: Staff[];
  resources?: Resource[];
};

export type Location = {
  id: number;
  name: string;
  email: string;
  phone: number;
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  tax_tyoe: string;
  service_tax: number;
  product_tax: number;
  google_map_url: string;
  lng: string;
  lat: string;
  status: number;
  is_default: number;
  google_review_url: string;
  facebook_review_url: string;
  created_at: Date;
  updated_at: Date;
  pivot: LocationPivot;
};

export type LocationPivot = {
  service_id: number;
  location_id: number;
};

export type Resource = {
  id: number;
  name: string;
  description: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  pivot: ResourcePivot;
};

export type ResourcePivot = {
  service_id: number;
  resource_id: string;
};

export type Staff = {
  id: number;
  role: number;
  name: string;
  email: string;
  phone: string;
  designation: string;
  gender: string;
  dob: Date;
  doj: Date;
  image: string;
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  country: string;
  zipcode: string;
  location_id: number;
  color: string;
  allow_calendar_booking: number;
  status: number;
  invited: number;
  created_at: Date;
  updated_at: Date;
  pivot: StaffPivot;
};

export type StaffPivot = {
  service_id: number;
  staff_id: number;
};
