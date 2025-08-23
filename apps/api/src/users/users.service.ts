import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User, UserRole } from './user.model';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User) {}

  createAdminIfNotExists = async () => {
    const email = 'admin@shop.local';
    const existing = await this.userModel.findOne({ where: { email } });
    if (existing) return existing;
    const passwordHash = await bcrypt.hash('admin123', Number(process.env.BCRYPT_SALT_ROUNDS || 10));
    return this.userModel.create({ email, fullName: 'Admin', passwordHash, role: UserRole.ADMIN } as any);
  };

  async createUser(data: { email: string; fullName: string; password: string }) {
    const passwordHash = await bcrypt.hash(data.password, Number(process.env.BCRYPT_SALT_ROUNDS || 10));
    return this.userModel.create({ email: data.email, fullName: data.fullName, passwordHash, role: UserRole.USER } as any);
  }

  findByEmail(email: string) {
    return this.userModel.findOne({ where: { email } });
  }

  findById(id: string) {
    return this.userModel.findByPk(id);
  }

  async getAllUsers() {
    return this.userModel.findAll({
      attributes: ['id', 'email', 'fullName', 'role', 'createdAt']
    });
  }

  async updateUserRole(id: string, role: string) {
    const user = await this.userModel.findByPk(id);
    if (!user) {
      throw new Error('User not found');
    }
    await user.update({ role } as any);
    return user;
  }

  async deleteUser(id: string) {
    const user = await this.userModel.findByPk(id);
    if (!user) {
      throw new Error('User not found');
    }
    await user.destroy();
    return { message: 'User deleted successfully' };
  }
}
