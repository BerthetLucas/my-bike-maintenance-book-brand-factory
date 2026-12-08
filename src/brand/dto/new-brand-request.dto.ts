import { IsBoolean, IsString } from 'class-validator';

export class NewBrandRequestDto {
  @IsString()
  name!: string;

  @IsBoolean()
  sparePartOnly!: boolean;

  @IsBoolean()
  bicycleOnly!: boolean;
}
