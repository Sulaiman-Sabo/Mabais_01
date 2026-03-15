import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { UpsertNewsDto } from "./dto/upsert-news.dto";
import { NewsService } from "./news.service";

@Controller("news")
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  list() {
    return this.newsService.list();
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  create(@Body() payload: UpsertNewsDto) {
    return this.newsService.create(payload);
  }

  @Patch(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  update(@Param("id") id: string, @Body() payload: Partial<UpsertNewsDto>) {
    return this.newsService.update(id, payload);
  }

  @Delete(":id")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  remove(@Param("id") id: string) {
    return this.newsService.remove(id);
  }
}
