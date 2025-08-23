import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, HasMany } from 'sequelize-typescript';
import { User } from '../users/user.model';
import { OrderItem } from './order-item.model';

@Table({ tableName: 'orders', timestamps: true })
export class Order extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  userId!: string;

  @Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
  total!: string;

  @HasMany(() => OrderItem)
  items?: OrderItem[];
}


