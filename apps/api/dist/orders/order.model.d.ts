import { Model } from 'sequelize-typescript';
import { OrderItem } from './order-item.model';
export declare class Order extends Model {
    id: string;
    userId: string;
    total: string;
    items?: OrderItem[];
}
