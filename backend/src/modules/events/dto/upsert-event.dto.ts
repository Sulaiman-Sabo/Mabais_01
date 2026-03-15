import { IsString } from "class-validator";

export class UpsertEventDto {
  @IsString()
  title!: string;

  @IsString()
  date!: string;

  @IsString()
  location!: string;

  @IsString()
  notes!: string;
}
