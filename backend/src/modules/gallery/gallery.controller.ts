import { Body, Controller, Delete, Get, Param, Post, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { CreateGalleryItemDto } from "./dto/create-gallery-item.dto";
import { GalleryService } from "./gallery.service";

@Controller("gallery")
export class GalleryController {
  constructor(private readonly galleryService: GalleryService) {}

  @Get()
  list() {
    return this.galleryService.list();
  }

  @Post("upload")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  create(@Body() payload: CreateGalleryItemDto) {
    return this.galleryService.create(payload);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  remove(@Param("id") id: string) {
    return this.galleryService.remove(id);
  }
}
