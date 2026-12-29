import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { ProductsRepository } from './products.repository';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsRepository) {}

  @Get()
  search(@Query('name') name: string) {
    return this.products.search(name);
  }

  @Get('by-supplier')
  bySupplier(@Query('email') email: string) {
    return this.products.bySupplier(email);
  }

  @Post()
  @UseGuards(AuthGuard)
  create(@Body() body: { name: string; supplierEmail: string }) {
    return this.products.create(body.name, body.supplierEmail);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  remove(@Param('id') id: string) {
    return this.products.remove(id);
  }
}
