import { Model } from 'sequelize-typescript';
import { ProductImage } from './product-image.model';
export declare class Product extends Model {
    id: string;
    title: string;
    description: string;
    price: string;
    images?: ProductImage[];
}
