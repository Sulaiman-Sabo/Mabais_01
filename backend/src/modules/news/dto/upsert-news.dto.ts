import { IsBoolean, IsOptional, IsString } from "class-validator";

export class UpsertNewsDto {
  @IsString()
  title!: string;

  @IsString()
  summary!: string;

  @IsOptional()
  @IsString()
  body?: string;

  @IsString()
  category!: string;

  @IsString()
  date!: string;

  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
