import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(): Promise<import("./product.model").Product[]>;
    findOne(id: string): Promise<import("./product.model").Product | null>;
    create(body: {
        title: string;
        description: string;
        price: number;
        images?: string[];
        category?: string;
    }): Promise<import("./product.model").Product | null>;
    update(id: string, body: {
        title?: string;
        description?: string;
        price?: number;
        images?: string[];
        category?: string;
    }): Promise<import("./product.model").Product | null>;
    remove(id: string): Promise<{
        message: string;
    }>;
    search(query: string): Promise<import("./product.model").Product[]>;
}
