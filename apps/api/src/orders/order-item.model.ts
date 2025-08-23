import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { Order } from './order.model';
import { Product } from '../products/product.model';

@Table({ tableName: 'order_items', timestamps: true })
export class OrderItem extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Order)
  @Column(DataType.UUID)
  orderId!: string;

  @BelongsTo(() => Order)
  order?: Order;

  @ForeignKey(() => Product)
  @Column(DataType.UUID)
  productId!: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  quantity!: number;

  @Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
  price!: string;
}


