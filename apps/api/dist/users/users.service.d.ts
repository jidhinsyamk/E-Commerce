import { User } from './user.model';
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: typeof User);
    createAdminIfNotExists: () => Promise<User>;
    createUser(data: {
        email: string;
        fullName: string;
        password: string;
    }): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findById(id: string): Promise<User | null>;
    getAllUsers(): Promise<User[]>;
    updateUserRole(id: string, role: string): Promise<User>;
    deleteUser(id: string): Promise<{
        message: string;
    }>;
}
