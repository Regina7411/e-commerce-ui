export type ProductType = {
    id: number;
    name: string | number ;
    shortDescription: string;
    description: string;
    price: number;
    sizes: string[];
    colors: string[];
    image: Record<string, string>;
};

export type ProductsType = ProductType[];