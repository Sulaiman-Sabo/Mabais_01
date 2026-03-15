import { IsEmail, IsString } from "class-validator";

export class CreateAdmissionDto {
  @IsString()
  studentName!: string;

  @IsString()
  guardianName!: string;

  @IsEmail()
  email!: string;

  @IsString()
  phone!: string;

  @IsString()
  gradeLevel!: string;

  @IsString()
  preferredStartTerm!: string;

  @IsString()
  notes!: string;
}
