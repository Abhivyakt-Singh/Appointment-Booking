export type Product = {
    name: string;
    category_id: string;
    brand: string;
    unit_price: number;
    purchase_cost: number;
    SKU: string;
    barcode: string;
    charge_tax: number;
};

export type ProductCategory = {
    category_name: string;
    category_type: number;
};

export type ProductQuantity = {
    product_id: number;
    location_id: number;
    history_type: number;
    stock_amount: number;
    discription?: string;
};