import { Model } from 'sequelize-typescript';
export declare enum UserRole {
    ADMIN = "admin",
    USER = "user"
}
export declare class User extends Model {
    id: string;
    email: string;
    passwordHash: string;
    fullName: string;
    role: UserRole;
}
