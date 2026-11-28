import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Coca-Cola 2L' }) // aparece na documentação
  @IsString()
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @MinLength(2, { message: 'O nome precisa ter ao menos 2 letras' })
  nome!: string;

  @ApiProperty({ example: 9.9 })
  @IsNotEmpty({ message: 'O preço é obrigatório' })
  @IsNumber({}, { message: 'O preço precisa ser um número' })
  @IsPositive({ message: 'O preço precisa ser maior que zero' })
  preco!: number;

  @ApiProperty({ example: 10 })
  @IsNotEmpty({ message: 'A quantidade é obrigatória' })
  @IsInt({ message: 'A quantidade precisa ser um número inteiro' })
  @Min(0, { message: 'A quantidade precisa ser maior ou igual a zero' })
  quantidade!: number;

  @ApiProperty({ example: 1 })
  @IsNotEmpty({ message: 'A categoria é obrigatória' })
  @IsInt({ message: 'A categoria precisa ser um número inteiro' })
  categoriaId!: number;
}
