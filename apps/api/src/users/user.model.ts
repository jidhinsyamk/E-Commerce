import { Table, Column, Model, DataType, PrimaryKey, Default, Unique } from 'sequelize-typescript';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

@Table({ tableName: 'users', timestamps: true })
export class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @Column({ type: DataType.STRING, allowNull: false })
  email!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  passwordHash!: string;

  @Column({ type: DataType.STRING, allowNull: false })
  fullName!: string;

  @Default(UserRole.USER)
  @Column({ type: DataType.ENUM(...Object.values(UserRole)), allowNull: false })
  role!: UserRole;
}


