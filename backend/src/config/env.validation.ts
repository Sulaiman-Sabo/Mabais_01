import { BadRequestException } from "@nestjs/common";

const requiredInProd = ["DATABASE_URL", "JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"];

export function validateEnv() {
  if (process.env.NODE_ENV !== "production") {
    return;
  }

  const missing = requiredInProd.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new BadRequestException(`Missing required environment variables: ${missing.join(", ")}`);
  }
}
