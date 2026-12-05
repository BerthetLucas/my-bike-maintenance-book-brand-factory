import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { brand as brandTable } from 'src/db/schema';
import { Brand } from 'src/domain/brand.model';
import { DrizzleBrandMapper } from './mappers/drizzle-brand.mapper';
import { eq } from 'drizzle-orm';
import { BrandNotFoundError } from 'src/domain/errors/brand-not-found.error';

@Injectable()
export class BrandRepository {
  constructor(
    @InjectDrizzle() private readonly db: NodePgDatabase,
    private readonly drizzleBrandMapper: DrizzleBrandMapper,
  ) {}

  async findAll(): Promise<Brand[]> {
    const brands = await this.db.select().from(brandTable);
    return brands.map((b) => this.drizzleBrandMapper.toDomain(b));
  }

  async findById(id: string): Promise<Brand> {
    const [brand] = await this.db
      .select()
      .from(brandTable)
      .where(eq(brandTable.id, id));

    if (!brand) {
      throw new BrandNotFoundError('This brand does not exist');
    }

    return this.drizzleBrandMapper.toDomain(brand);
  }

  async create(brand: Brand): Promise<Brand> {
    const drizzleBrand = this.drizzleBrandMapper.fromDomain(brand);
    const [createdBrand] = await this.db
      .insert(brandTable)
      .values(drizzleBrand)
      .returning();

    return this.drizzleBrandMapper.toDomain(createdBrand);
  }

  async update(brand: Brand): Promise<Brand> {
    const drizzleBrand = this.drizzleBrandMapper.fromDomain(brand);
    const [updatedBrand] = await this.db
      .update(brandTable)
      .set(drizzleBrand)
      .where(eq(brandTable.id, brand.getBrandId()))
      .returning();

    if (!updatedBrand) {
      throw new BrandNotFoundError('This brand does not exist');
    }

    return this.drizzleBrandMapper.toDomain(updatedBrand);
  }

  async delete(id: string): Promise<void> {
    const brandToDelete = await this.db
      .select()
      .from(brandTable)
      .where(eq(brandTable.id, id))
      .limit(1);

    if (!brandToDelete) {
      throw new BrandNotFoundError('This brand does not exist');
    }

    await this.db.delete(brandTable).where(eq(brandTable.id, id)).execute();
  }
}
