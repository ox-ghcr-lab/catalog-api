import 'reflect-metadata';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ProductsController } from './products.controller';
import { ProductsRepository } from './products.repository';

@Module({ controllers: [ProductsController], providers: [ProductsRepository] })
class AppModule {}

NestFactory.create(AppModule).then(app => app.listen(3000));
