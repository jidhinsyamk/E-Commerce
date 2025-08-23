import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(body: {
        email: string;
        fullName: string;
        password: string;
    }): Promise<import("./user.model").User>;
    seedAdmin(): Promise<import("./user.model").User>;
}
