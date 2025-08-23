import { Product } from './product.model';
import { ProductImage } from './product-image.model';
export declare class ProductsService {
    private readonly productModel;
    private readonly productImageModel;
    constructor(productModel: typeof Product, productImageModel: typeof ProductImage);
    findAll(): Promise<Product[]>;
    findOne(id: string): Promise<Product | null>;
    create(data: {
        title: string;
        description: string;
        price: number;
        images?: string[];
        category?: string;
    }): Promise<Product | null>;
    update(id: string, data: {
        title?: string;
        description?: string;
        price?: number;
        images?: string[];
        category?: string;
    }): Promise<Product | null>;
    remove(id: string): Promise<{
        message: string;
    }>;
    search(query: string): Promise<Product[]>;
}
