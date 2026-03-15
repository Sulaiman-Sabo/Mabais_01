import { Injectable, NotFoundException } from "@nestjs/common";
import { InMemoryRepository } from "../../database/in-memory.repository";
import { UpsertNewsDto } from "./dto/upsert-news.dto";

@Injectable()
export class NewsService {
  constructor(private readonly repository: InMemoryRepository) {}

  list() {
    return this.repository.getNews();
  }

  create(payload: UpsertNewsDto) {
    return this.repository.createNews({
      title: payload.title,
      summary: payload.summary,
      body: payload.body ?? "",
      category: payload.category,
      date: payload.date,
      published: payload.published ?? true
    });
  }

  update(id: string, payload: Partial<UpsertNewsDto>) {
    const updated = this.repository.updateNews(id, payload);
    if (!updated) {
      throw new NotFoundException("News article not found");
    }

    return updated;
  }

  remove(id: string) {
    const removed = this.repository.deleteNews(id);
    if (!removed) {
      throw new NotFoundException("News article not found");
    }

    return { success: true };
  }
}
