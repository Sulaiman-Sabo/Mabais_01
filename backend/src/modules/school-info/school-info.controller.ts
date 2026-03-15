import { Body, Controller, Get, Put, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { UpdateSchoolInfoDto } from "./dto/update-school-info.dto";
import { SchoolInfoService } from "./school-info.service";

@Controller()
export class SchoolInfoController {
  constructor(private readonly schoolInfoService: SchoolInfoService) {}

  @Get("school-info")
  getSchoolInfo() {
    return this.schoolInfoService.getSchoolInfo();
  }

  @Get("leadership")
  getLeadership() {
    return this.schoolInfoService.getLeadership();
  }

  @Get("academics/programs")
  getPrograms() {
    return this.schoolInfoService.getPrograms();
  }

  @Get("facilities")
  getFacilities() {
    return this.schoolInfoService.getFacilities();
  }

  @Put("school-info")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "content_admin")
  updateSchoolInfo(@Body() payload: UpdateSchoolInfoDto) {
    return this.schoolInfoService.updateSchoolInfo(payload);
  }
}
