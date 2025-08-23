import { Model } from 'sequelize-typescript';
import { Order } from './order.model';
export declare class OrderItem extends Model {
    id: string;
    orderId: string;
    order?: Order;
    productId: string;
    quantity: number;
    price: string;
}
