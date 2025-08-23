import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Product } from './product.model';

@Table({ tableName: 'product_images', timestamps: true })
export class ProductImage extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Product)
  @Column(DataType.UUID)
  productId!: string;

  @BelongsTo(() => Product)
  product?: Product;

  @Column({ type: DataType.STRING, allowNull: false })
  url!: string;
}


