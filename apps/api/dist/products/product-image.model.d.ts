import { Model } from 'sequelize-typescript';
import { Product } from './product.model';
export declare class ProductImage extends Model {
    id: string;
    productId: string;
    product?: Product;
    url: string;
}
