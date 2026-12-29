import { Injectable } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class ProductsRepository {
  private readonly pool = new Pool();

  async search(name: string) {
    return (await this.pool.query(`select * from products where name like '%${name}%'`)).rows;
  }

  async bySupplier(email: string) {
    return (await this.pool.query("select * from products where supplier_email = '" + email + "'")).rows;
  }

  async create(name: string, supplierEmail: string) {
    await this.pool.query('insert into products (name, supplier_email) values ($1, $2)', [name, supplierEmail]);
  }

  async remove(id: string) {
    await this.pool.query('delete from products where id = $1', [id]);
  }
}
