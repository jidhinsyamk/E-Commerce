import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Product } from './product.model';
import { ProductImage } from './product-image.model';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product) private readonly productModel: typeof Product,
    @InjectModel(ProductImage) private readonly productImageModel: typeof ProductImage,
  ) {}

  async findAll() {
    return this.productModel.findAll({ include: [ProductImage] });
  }

  async findOne(id: string) {
    return this.productModel.findByPk(id, { include: [ProductImage] });
  }

  async create(data: { title: string; description: string; price: number; images?: string[]; category?: string }) {
    const product = await this.productModel.create({ 
      title: data.title, 
      description: data.description, 
      price: String(data.price),
      category: data.category || 'General'
    } as any);
    if (data.images?.length) {
      await Promise.all(data.images.map((url) => this.productImageModel.create({ productId: (product as any).id, url })));
    }
    return this.findOne((product as any).id);
  }

  async update(id: string, data: { title?: string; description?: string; price?: number; images?: string[]; category?: string }) {
    const product = await this.productModel.findByPk(id);
    if (!product) {
      throw new Error('Product not found');
    }
    
    await product.update(data as any);
    
    if (data.images?.length) {
      // Remove existing images
      await this.productImageModel.destroy({ where: { productId: id } });
      // Add new images
      await Promise.all(data.images.map((url) => this.productImageModel.create({ productId: id, url })));
    }
    
    return this.findOne(id);
  }

  async remove(id: string) {
    const product = await this.productModel.findByPk(id);
    if (!product) {
      throw new Error('Product not found');
    }
    
    // Remove associated images
    await this.productImageModel.destroy({ where: { productId: id } });
    
    // Remove product
    await product.destroy();
    
    return { message: 'Product deleted successfully' };
  }

  async search(query: string) {
    return this.productModel.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.iLike]: `%${query}%` } },
          { description: { [Op.iLike]: `%${query}%` } },
          { category: { [Op.iLike]: `%${query}%` } }
        ]
      },
      include: [ProductImage]
    });
  }
}
