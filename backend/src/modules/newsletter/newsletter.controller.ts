import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { SubscribeDto } from "./dto/subscribe.dto";
import { NewsletterService } from "./newsletter.service";

@Controller("newsletter")
export class NewsletterController {
  constructor(private readonly newsletterService: NewsletterService) {}

  @Post("subscribe")
  subscribe(@Body() payload: SubscribeDto) {
    return this.newsletterService.subscribe(payload.email);
  }

  @Post("unsubscribe")
  unsubscribe(@Body() payload: SubscribeDto) {
    return this.newsletterService.unsubscribe(payload.email);
  }

  @Get("subscribers")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  list() {
    return this.newsletterService.list();
  }
}
