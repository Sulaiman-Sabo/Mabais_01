import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { randomUUID } from "crypto";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService
  ) {}

  async login(payload: LoginDto) {
    const adminEmail = this.configService.get<string>("adminSeed.email") ?? "admin@mabais.org";
    const adminPassword = this.configService.get<string>("adminSeed.password") ?? "ChangeMe123!";

    if (payload.email !== adminEmail || payload.password !== adminPassword) {
      throw new UnauthorizedException("Invalid credentials");
    }

    const subject = randomUUID();
    const tokenPayload = {
      sub: subject,
      email: payload.email,
      roles: ["super_admin"]
    };

    return {
      accessToken: await this.jwtService.signAsync(tokenPayload, {
        secret: this.configService.get<string>("jwt.accessSecret"),
        expiresIn: "15m"
      }),
      refreshToken: await this.jwtService.signAsync(tokenPayload, {
        secret: this.configService.get<string>("jwt.refreshSecret"),
        expiresIn: "7d"
      })
    };
  }
}
