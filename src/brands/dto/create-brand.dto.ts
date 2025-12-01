import { IsString, MinLength } from "class-validator";

export class CreateBrandDto {
  @IsString() // Valida que el valor sea una cadena de texto
  @MinLength(1) // Valida que la longitud mínima sea 1
  name: string;
}
