import { Brand } from 'src/domain/brand.model';
import { BrandResponseDto } from '../dto/brand-response.dto';
import { BrandRequestDto } from '../dto/brand-request.dto';

export class BrandDtoMapper {
  toDto(brand: Brand): BrandResponseDto {
    return {
      id: brand.getBrandId(),
      name: brand.getBrandName(),
      sparePartOnly: brand.isSparePartOnly(),
      bicycleOnly: brand.isBicycleOnly(),
    };
  }

  fromDto(brandRequestDto: BrandRequestDto): string {
    return brandRequestDto.id;
  }
}
