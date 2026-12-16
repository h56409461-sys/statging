import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { Product } from './product.entity.js';
import {
  createProductSchema,
  productIdSchema,
  updateProductSchema,
  type CreateProductInput,
  type UpdateProductInput,
} from './products.schemas.js';
import { ProductsService } from './products.service.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body({ schema: createProductSchema }) input: CreateProductInput): Promise<Product> {
    return this.productsService.create(input);
  }

  @Get()
  findAll(): Promise<Product[]> {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', { schema: productIdSchema }) id: number): Promise<Product> {
    return this.productsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', { schema: productIdSchema }) id: number,
    @Body({ schema: updateProductSchema }) input: UpdateProductInput,
  ): Promise<Product> {
    return this.productsService.update(id, input);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', { schema: productIdSchema }) id: number): Promise<void> {
    return this.productsService.remove(id);
  }
}