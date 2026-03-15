import { Injectable } from "@nestjs/common";
import { InMemoryRepository } from "../../database/in-memory.repository";

@Injectable()
export class NewsletterService {
  constructor(private readonly repository: InMemoryRepository) {}

  subscribe(email: string) {
    return this.repository.addSubscriber(email);
  }

  unsubscribe(email: string) {
    return this.repository.unsubscribe(email);
  }

  list() {
    return this.repository.getSubscribers();
  }
}
