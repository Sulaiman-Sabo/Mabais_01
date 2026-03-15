import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import configuration from "./config/configuration";
import { validateEnv } from "./config/env.validation";
import { DatabaseModule } from "./database/database.module";
import { AdmissionsModule } from "./modules/admissions/admissions.module";
import { AuthModule } from "./modules/auth/auth.module";
import { EventsModule } from "./modules/events/events.module";
import { GalleryModule } from "./modules/gallery/gallery.module";
import { NewsletterModule } from "./modules/newsletter/newsletter.module";
import { NewsModule } from "./modules/news/news.module";
import { SchoolInfoModule } from "./modules/school-info/school-info.module";
import { AppController } from "./app.controller";

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			load: [configuration],
			validate: () => {
				validateEnv();
				return process.env;
			}
		}),
		ThrottlerModule.forRoot([
			{
				ttl: 60_000,
				limit: 120
			}
		]),
		DatabaseModule,
		AuthModule,
		SchoolInfoModule,
		NewsModule,
		EventsModule,
		GalleryModule,
		AdmissionsModule,
		NewsletterModule
	],
	controllers: [AppController],
	providers: [
		{
			provide: APP_GUARD,
			useClass: ThrottlerGuard
		}
	]
})
export class AppModule {}
