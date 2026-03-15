import { Global, Module } from "@nestjs/common";
import { InMemoryRepository } from "./in-memory.repository";

@Global()
@Module({
  providers: [InMemoryRepository],
  exports: [InMemoryRepository]
})
export class DatabaseModule {}
