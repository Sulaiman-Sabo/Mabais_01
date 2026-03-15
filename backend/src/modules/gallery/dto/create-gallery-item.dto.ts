import { IsIn, IsString } from "class-validator";

export class CreateGalleryItemDto {
  @IsString()
  title!: string;

  @IsString()
  url!: string;

  @IsIn(["image", "video"])
  type!: "image" | "video";

  @IsString()
  altText!: string;
}
