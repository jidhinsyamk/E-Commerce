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
exports.AiController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const products_service_1 = require("../products/products.service");
let AiController = class AiController {
    productsService;
    constructor(productsService) {
        this.productsService = productsService;
    }
    async chat(body) {
        const { message, context } = body;
        let response = "I'm here to help you with your shopping needs!";
        if (message.toLowerCase().includes('product') || message.toLowerCase().includes('item')) {
            response = "I can help you find products! Try searching for specific categories like 'electronics', 'clothing', or 'books'.";
        }
        else if (message.toLowerCase().includes('price') || message.toLowerCase().includes('cost')) {
            response = "Our products are competitively priced. You can see prices on each product page.";
        }
        else if (message.toLowerCase().includes('shipping') || message.toLowerCase().includes('delivery')) {
            response = "We offer fast shipping and delivery options. Standard shipping takes 3-5 business days.";
        }
        else if (message.toLowerCase().includes('return') || message.toLowerCase().includes('refund')) {
            response = "We have a 30-day return policy for most items. Contact our customer service for assistance.";
        }
        return { message: response };
    }
    async getRecommendations(body) {
        const { query, limit = 5 } = body;
        const products = await this.productsService.search(query);
        return {
            recommendations: products.slice(0, limit).map(product => ({
                id: product.id,
                name: product.title,
                price: product.price,
                category: product.category || 'General'
            }))
        };
    }
};
exports.AiController = AiController;
__decorate([
    (0, common_1.Post)('chat'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "chat", null);
__decorate([
    (0, common_1.Post)('recommendations'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AiController.prototype, "getRecommendations", null);
exports.AiController = AiController = __decorate([
    (0, common_1.Controller)('ai'),
    __metadata("design:paramtypes", [products_service_1.ProductsService])
], AiController);
//# sourceMappingURL=ai.controller.js.map