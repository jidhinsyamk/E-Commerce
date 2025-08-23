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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const product_model_1 = require("./product.model");
const product_image_model_1 = require("./product-image.model");
let ProductsService = class ProductsService {
    productModel;
    productImageModel;
    constructor(productModel, productImageModel) {
        this.productModel = productModel;
        this.productImageModel = productImageModel;
    }
    async findAll() {
        return this.productModel.findAll({ include: [product_image_model_1.ProductImage] });
    }
    async findOne(id) {
        return this.productModel.findByPk(id, { include: [product_image_model_1.ProductImage] });
    }
    async create(data) {
        const product = await this.productModel.create({
            title: data.title,
            description: data.description,
            price: String(data.price),
            category: data.category || 'General'
        });
        if (data.images?.length) {
            await Promise.all(data.images.map((url) => this.productImageModel.create({ productId: product.id, url })));
        }
        return this.findOne(product.id);
    }
    async update(id, data) {
        const product = await this.productModel.findByPk(id);
        if (!product) {
            throw new Error('Product not found');
        }
        await product.update(data);
        if (data.images?.length) {
            await this.productImageModel.destroy({ where: { productId: id } });
            await Promise.all(data.images.map((url) => this.productImageModel.create({ productId: id, url })));
        }
        return this.findOne(id);
    }
    async remove(id) {
        const product = await this.productModel.findByPk(id);
        if (!product) {
            throw new Error('Product not found');
        }
        await this.productImageModel.destroy({ where: { productId: id } });
        await product.destroy();
        return { message: 'Product deleted successfully' };
    }
    async search(query) {
        return this.productModel.findAll({
            where: {
                [sequelize_2.Op.or]: [
                    { title: { [sequelize_2.Op.iLike]: `%${query}%` } },
                    { description: { [sequelize_2.Op.iLike]: `%${query}%` } },
                    { category: { [sequelize_2.Op.iLike]: `%${query}%` } }
                ]
            },
            include: [product_image_model_1.ProductImage]
        });
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(product_model_1.Product)),
    __param(1, (0, sequelize_1.InjectModel)(product_image_model_1.ProductImage)),
    __metadata("design:paramtypes", [Object, Object])
], ProductsService);
//# sourceMappingURL=products.service.js.map