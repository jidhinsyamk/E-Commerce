"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const user_model_1 = require("./user.model");
const bcrypt = require("bcrypt");
let UsersService = class UsersService {
    userModel;
    constructor(userModel) {
        this.userModel = userModel;
    }
    createAdminIfNotExists = async () => {
        const email = 'admin@shop.local';
        const existing = await this.userModel.findOne({ where: { email } });
        if (existing)
            return existing;
        const passwordHash = await bcrypt.hash('admin123', Number(process.env.BCRYPT_SALT_ROUNDS || 10));
        return this.userModel.create({ email, fullName: 'Admin', passwordHash, role: user_model_1.UserRole.ADMIN });
    };
    async createUser(data) {
        const passwordHash = await bcrypt.hash(data.password, Number(process.env.BCRYPT_SALT_ROUNDS || 10));
        return this.userModel.create({ email: data.email, fullName: data.fullName, passwordHash, role: user_model_1.UserRole.USER });
    }
    findByEmail(email) {
        return this.userModel.findOne({ where: { email } });
    }
    findById(id) {
        return this.userModel.findByPk(id);
    }
    async getAllUsers() {
        return this.userModel.findAll({
            attributes: ['id', 'email', 'fullName', 'role', 'createdAt']
        });
    }
    async updateUserRole(id, role) {
        const user = await this.userModel.findByPk(id);
        if (!user) {
            throw new Error('User not found');
        }
        await user.update({ role });
        return user;
    }
    async deleteUser(id) {
        const user = await this.userModel.findByPk(id);
        if (!user) {
            throw new Error('User not found');
        }
        await user.destroy();
        return { message: 'User deleted successfully' };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(user_model_1.User)),
    __metadata("design:paramtypes", [Object])
], UsersService);
//# sourceMappingURL=users.service.js.map