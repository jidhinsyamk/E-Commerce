import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
export declare class AuthController {
    private readonly authService;
    private readonly usersService;
    constructor(authService: AuthService, usersService: UsersService);
    register(body: {
        email: string;
        password: string;
        fullName: string;
    }): Promise<{
        access_token: string;
    }>;
    login(body: {
        email: string;
        password: string;
    }): Promise<{
        access_token: string;
    }>;
    verifyToken(req: any): Promise<{
        user: {
            id: string;
            email: string;
            fullName: string;
            role: import("../users/user.model").UserRole;
        };
    }>;
}
