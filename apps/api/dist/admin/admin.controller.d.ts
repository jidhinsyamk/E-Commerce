import { UsersService } from '../users/users.service';
import { ProductsService } from '../products/products.service';
export declare class AdminController {
    private readonly usersService;
    private readonly productsService;
    constructor(usersService: UsersService, productsService: ProductsService);
    getAllUsers(): Promise<import("../users/user.model").User[]>;
    updateUserRole(id: string, body: {
        role: string;
    }): Promise<import("../users/user.model").User>;
    deleteUser(id: string): Promise<{
        message: string;
    }>;
    getAllProducts(): Promise<import("../products/product.model").Product[]>;
    getStats(): Promise<{
        totalUsers: number;
        totalProducts: number;
        usersByRole: {
            admin: number;
            user: number;
        };
    }>;
}
