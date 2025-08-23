"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const config_1 = require("@nestjs/config");
const user_model_1 = require("../users/user.model");
const product_model_1 = require("../products/product.model");
const product_image_model_1 = require("../products/product-image.model");
const cart_item_model_1 = require("../carts/cart-item.model");
const order_model_1 = require("../orders/order.model");
const order_item_model_1 = require("../orders/order-item.model");
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            sequelize_1.SequelizeModule.forRootAsync({
                useFactory: () => ({
                    dialect: 'postgres',
                    host: process.env.DATABASE_HOST || 'localhost',
                    port: Number(process.env.DATABASE_PORT || 5432),
                    username: process.env.DATABASE_USER || 'postgres',
                    password: process.env.DATABASE_PASSWORD || 'postgres',
                    database: process.env.DATABASE_NAME || 'ecommerce',
                    models: [user_model_1.User, product_model_1.Product, product_image_model_1.ProductImage, cart_item_model_1.CartItem, order_model_1.Order, order_item_model_1.OrderItem],
                    autoLoadModels: true,
                    synchronize: true,
                    logging: false,
                }),
            }),
        ],
    })
], DatabaseModule);
//# sourceMappingURL=database.module.js.map