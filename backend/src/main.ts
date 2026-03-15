import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import cookieParser from "cookie-parser";
import csurf from "csurf";
import helmet from "helmet";
import { AppModule } from "./app.module";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.use(helmet());
	app.use(cookieParser());
	app.use(
		csurf({
			cookie: {
				httpOnly: true,
				sameSite: "strict",
				secure: process.env.NODE_ENV === "production"
			}
		})
	);

	app.setGlobalPrefix("api/v1");
	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true
		})
	);

	const port = Number(process.env.API_PORT ?? 4000);
	await app.listen(port);
}

void bootstrap();
