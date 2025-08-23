import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from './product.model';
import { ProductImage } from './product-image.model';

@Module({
  imports: [SequelizeModule.forFeature([Product, ProductImage])],
  providers: [ProductsService],
  controllers: [ProductsController]
})
export class ProductsModule {}
