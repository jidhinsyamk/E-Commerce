import { Model } from 'sequelize-typescript';
export declare class CartItem extends Model {
    id: string;
    userId: string;
    productId: string;
    quantity: number;
}
