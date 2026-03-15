import { Injectable } from "@nestjs/common";
import { InMemoryRepository } from "../../database/in-memory.repository";
import { UpdateSchoolInfoDto } from "./dto/update-school-info.dto";

@Injectable()
export class SchoolInfoService {
  constructor(private readonly repository: InMemoryRepository) {}

  getSchoolInfo() {
    return this.repository.getSchoolInfo();
  }

  updateSchoolInfo(payload: UpdateSchoolInfoDto) {
    return this.repository.updateSchoolInfo(payload);
  }

  getLeadership() {
    return this.repository.getLeadership();
  }

  getPrograms() {
    return this.repository.getPrograms();
  }

  getFacilities() {
    return this.repository.getFacilities();
  }
}
