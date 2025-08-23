import { ProductsService } from '../products/products.service';
export declare class AiController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    chat(body: {
        message: string;
        context: string;
    }): Promise<{
        message: string;
    }>;
    getRecommendations(body: {
        query: string;
        limit: number;
    }): Promise<{
        recommendations: {
            id: string;
            name: string;
            price: string;
            category: any;
        }[];
    }>;
}
