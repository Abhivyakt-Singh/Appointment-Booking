interface ICreateServiceCategory {
  name: string;
  status: string;
  description: string;
  color: string;
}

interface IServiceCategoryResponse {
  status: boolean;
  message: string;
  data?: IServiceCategoryResponseData;
  errors?: string | Object;
}

interface IServiceCategoryResponseData {
  name: string;
  slug: string;
  image: string;
  color: string;
  description: string;
  status: string;
  updated_at: Date;
  created_at: Date;
  id: number;
}
