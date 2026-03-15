import { Controller, Get, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class AppController {
  @Get("health")
  health() {
    return {
      status: "ok",
      timestamp: new Date().toISOString()
    };
  }

  @Get("csrf-token")
  csrfToken(@Req() request: Request & { csrfToken: () => string }) {
    return {
      csrfToken: request.csrfToken()
    };
  }
}
