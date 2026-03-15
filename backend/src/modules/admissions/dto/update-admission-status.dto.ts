import { IsIn } from "class-validator";

export class UpdateAdmissionStatusDto {
  @IsIn(["submitted", "reviewing", "accepted", "rejected"])
  status!: "submitted" | "reviewing" | "accepted" | "rejected";
}
