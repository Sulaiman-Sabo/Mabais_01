import { Body, Controller, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../../common/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { AdmissionsService } from "./admissions.service";
import { CreateAdmissionDto } from "./dto/create-admission.dto";
import { UpdateAdmissionStatusDto } from "./dto/update-admission-status.dto";

@Controller("admissions")
export class AdmissionsController {
  constructor(private readonly admissionsService: AdmissionsService) {}

  @Post("apply")
  apply(@Body() payload: CreateAdmissionDto) {
    return this.admissionsService.apply(payload);
  }

  @Get("applications")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "admissions_officer")
  list() {
    return this.admissionsService.list();
  }

  @Patch("applications/:id/status")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles("super_admin", "admissions_officer")
  updateStatus(@Param("id") id: string, @Body() payload: UpdateAdmissionStatusDto) {
    return this.admissionsService.updateStatus(id, payload);
  }
}
