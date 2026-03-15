import { Injectable, NotFoundException } from "@nestjs/common";
import { InMemoryRepository } from "../../database/in-memory.repository";
import { CreateAdmissionDto } from "./dto/create-admission.dto";
import { UpdateAdmissionStatusDto } from "./dto/update-admission-status.dto";

@Injectable()
export class AdmissionsService {
  constructor(private readonly repository: InMemoryRepository) {}

  apply(payload: CreateAdmissionDto) {
    return this.repository.createAdmission(payload);
  }

  list() {
    return this.repository.getAdmissions();
  }

  updateStatus(id: string, payload: UpdateAdmissionStatusDto) {
    const updated = this.repository.updateAdmissionStatus(id, payload.status);
    if (!updated) {
      throw new NotFoundException("Admission application not found");
    }

    return updated;
  }
}
