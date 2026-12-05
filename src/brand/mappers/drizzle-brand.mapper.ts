import { Injectable } from '@nestjs/common';
import { DrizzleBrand } from 'src/db/schema';
import { Brand } from 'src/domain/brand.model';

@Injectable()
export class DrizzleBrandMapper {
  toDomain(drizzleBrand: DrizzleBrand): Brand {
    return new Brand({
      id: drizzleBrand.id,
      name: drizzleBrand.name,
      sparePartOnly: drizzleBrand.sparePartOnly,
      bicycleOnly: drizzleBrand.bicycleOnly,
    });
  }

  fromDomain(brand: Brand): DrizzleBrand {
    return {
      id: brand.getBrandId(),
      name: brand.getBrandName(),
      sparePartOnly: brand.isSparePartOnly(),
      bicycleOnly: brand.isBicycleOnly(),
    };
  }
}
