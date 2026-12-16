import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './product.entity.js';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';


// hsavghdsvhv
// hello world

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}

// This is a sample module for managing products in a NestJS application. It imports the necessary modules, defines the controller and service for handling product-related operations, and sets up the TypeORM integration for the Product entity.