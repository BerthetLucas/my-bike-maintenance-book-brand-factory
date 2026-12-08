import { NewBrand } from 'src/domain/brand.model';
import { NewBrandRequestDto } from '../dto/new-brand-request.dto';
import { DrizzleNewBrand } from 'src/db/schema';

export class NewBrandMapper {
  fromDto(newBrandRequestDto: NewBrandRequestDto): NewBrand {
    return {
      name: newBrandRequestDto.name,
      sparePartOnly: newBrandRequestDto.sparePartOnly,
      bicycleOnly: newBrandRequestDto.bicycleOnly,
    };
  }

  fromDomain(newBrand: NewBrand): DrizzleNewBrand {
    return {
      name: newBrand.name,
      sparePartOnly: newBrand.sparePartOnly,
      bicycleOnly: newBrand.bicycleOnly,
    };
  }
}
