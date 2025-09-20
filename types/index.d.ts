type Response = {
  status: boolean;
  message: string;
  data?: any;
  errors?: string | Object;
};

type ILocations = {
  status: boolean;
  data: ILocation[];
};

type ILocation = {
  id: number;
  name: string;
  email: string;
  phone: number;
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  country?: string;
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
  created_at: string;
  updated_at: string;
  tax: any;
};

type IStaffs = {
  status: boolean;
  data: IStaff[];
};

type IStaff = {
  staff_id?: number;
  id: number;
  permission: any;
  name: string;
  email: string;
  phone: string;
  designation: any;
  gender: string;
  dob: any;
  doj: string;
  photo: any;
  address?: string;
  state?: string;
  city?: string;
  zipcode?: string;
  location_id: number;
  color: string;
  allow_calendar_booking: number;
  status: number;
  invited: number;
  created_at: string;
  updated_at: string;
  services: IStaffService[];
};

type IStaffService = {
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
  created_at: string;
  updated_at: string;
  type: string;
  pivot: IStaffServicePivot;
};

type IStaffServicePivot = {
  staff_id: number;
  service_id: number;
};

type IServiceCategoryWithServices = {
  status: boolean;
  data: IServiceCategoryWithService[];
};

type IServiceCategoryWithService = {
  id: number;
  name: string;
  slug: string;
  image: string;
  color: string;
  description: string;
  status: number;
  created_at: string;
  updated_at: string;
  services: IServiceCategoryWithServicesService[];
};
type IServiceCategoryWithServicesService = {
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
  created_at: string;
  updated_at: string;
  type: string;
  locations: IServiceCategoryWithServicesServiceLocation[];
  price_options: IServiceCategoryWithServicesServicePriceOption[];
};

type IServiceCategoryWithServicesServiceLocation = {
  id: number;
  name: string;
  email: string;
  phone: number;
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  country?: string;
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
  created_at: string;
  updated_at: string;
  pivot: IServiceCategoryWithServicesServicePivot;
};

type IServiceCategoryWithServicesServicePivot = {
  service_id: number;
  location_id: number;
};

type IServiceCategoryWithServicesServicePriceOption = {
  id: number;
  service_id: number;
  name: string;
  has_processing_time: number;
  duration: string;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  buffer_time_type: string;
  buffer_time: number;
  price_type: string;
  price: number;
  created_at: string;
  updated_at: string;
  type: string;
  fullName: string;
  service: IServiceCategoryWithServicesService2;
};

type IServiceCategoryWithServicesService2 = {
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
  created_at: string;
  updated_at: string;
  type: string;
};

type ICreateServices = {
  resources: number[];
  locations: number[];
  staffs: number[];
  price_options: ICreateServicesPriceOption[];
  name: string;
  category_id: number;
  description: string;
  status: number;
  enable_online_booking: number;
  charge_tax: number;
  has_resource_enable: number;
  image: [];
};

type ICreateServicesPriceOption = {
  name: string;
  has_processing_time: number;
  duration: number;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  buffer_time_type: number;
  buffer_time: number;
  price: number;
  price_type: number;
  advance_price_options: ICreateServicesAdvancePriceOption[];
};

type ICreateServicesAdvancePriceOption = {
  staff_id: number;
  has_processing_time: number;
  duration: number;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  price: number;
  price_type: number;
};

type ICreateServicesResponse = {
  status: boolean;
  message: string;
  data?: ICreateServicesResponseData;
  errors?: string | Object;
};

type ICreateServicesResponseData = {
  name: string;
  slug: string;
  category_id: string;
  image: string;
  description: string;
  status: string;
  enable_online_booking: string;
  charge_tax: string;
  has_resource_enable: string;
  updated_at: Date;
  created_at: Date;
  id: number;
  type: string;
};

type IResourcesResponse = {
  status: boolean;
  data: IResource[];
};

type IResource = {
  id: number;
  name: string;
  description: string;
  status: number;
  created_at: string;
  updated_at: string;
  services: IResourceService[];
};

type IResourceService = {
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
  created_at: string;
  updated_at: string;
  type: string;
  pivot: IResourceServicePivot;
};

type IResourceServicePivot = {
  resource_id: string;
  service_id: number;
};

// service
type IServiceResponse = {
  status: boolean;
  data: IService[];
};

type IServicePriceOption = {
  id: number;
  service_id: number;
  name: string;
  has_processing_time: number;
  duration: string;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  buffer_time_type: string;
  buffer_time: number;
  price_type: string;
  price: number;
  created_at: Date;
  updated_at: Date;
  type: string;
  fullName: string;
  advance_price_options: IServiceAdvancePriceOption[];
  service: IService;
};

type IService = {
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
  price_options?: IServicePriceOption[];
  locations?: IServiceLocation[];
  staffs?: IServiceStaff[];
  resources?: IServiceResource[];
};

type IServiceAdvancePriceOption = {
  id: number;
  service_id: number;
  staff_id: number;
  service_pricing_options_id: number;
  has_processing_time: number;
  duration: string;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  price: number;
  price_type: string;
  created_at: Date;
  updated_at: Date;
};

type IServiceLocation = {
  id: number;
  name: string;
  email: string;
  phone: number;
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  country: null | string;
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
  pivot: IServiceLocationPivot;
};

type IServiceLocationPivot = {
  service_id: number;
  location_id: number;
};

type IServiceResource = {
  id: number;
  name: string;
  description: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  pivot: IServiceResourcePivot;
};

type IServiceResourcePivot = {
  service_id: number;
  resource_id: string;
};

type IServiceStaff = {
  id: number;
  permission: null;
  name: string;
  email: string;
  phone: string;
  designation: null;
  gender: string;
  dob: null;
  doj: Date;
  photo: null;
  address: null | string;
  state: null | string;
  city: null | string;
  zipcode: null | string;
  location_id: number;
  color: string;
  allow_calendar_booking: number;
  status: number;
  invited: number;
  created_at: Date;
  updated_at: Date;
  pivot: StaffPivot;
};

type IServiceStaffPivot = {
  service_id: number;
  staff_id: number;
};

// update service
type IUpdateService = {
  image: Array<any>;
  images: Array<any>;
  service_id: number;
  name: string;
  category_id: string;
  description: string;
  status: string;
  enable_online_booking: string;
  charge_tax: string;
  has_resource_enable: number;
  resources: number[];
  locations: number[];
  staffs: number[];
  price_options: IUpdateServicePriceOption[];
};

type IUpdateServicePriceOption = {
  name: string;
  has_processing_time: number;
  duration: number;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  buffer_time_type: number;
  buffer_time: number;
  price: number;
  price_type: number;
  advance_price_options: IUpdateServiceAdvancePriceOption[];
};

type IUpdateServiceAdvancePriceOption = {
  staff_id: number;
  has_processing_time: number;
  duration: number;
  setup_time: number;
  processing_time: number;
  finish_time: number;
  price: number;
  price_type: number;
};

type IUpdateServiceResponse = {
  status: boolean;
  message: string;
  data?: IUpdateServiceData;
  errors?: string | Object;
};

type IUpdateServiceData = {
  id: number;
  name: string;
  slug: string;
  category_id: string;
  image: string;
  description: string;
  status: string;
  enable_online_booking: string;
  charge_tax: string;
  has_resource_enable: string;
  created_at: Date;
  updated_at: Date;
  type: string;
};
