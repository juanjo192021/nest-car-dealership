// import { PartialType } from '@nestjs/mapped-types';
// import { CreateBrandDto } from './create-brand.dto';

// export class UpdateBrandDto extends PartialType(CreateBrandDto) {}


import { IsString, MinLength } from "class-validator";

export class UpdateBrandDto {
  @IsString() // Valida que el valor sea una cadena de texto
  @MinLength(1) // Valida que la longitud mínima sea 1
  name: string;
}
