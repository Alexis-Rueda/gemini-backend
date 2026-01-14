import { IsNotEmpty, IsString } from 'class-validator';

export class OrthographyDto {

  @IsString()
  @IsNotEmpty()
  readonly prompt: string

}