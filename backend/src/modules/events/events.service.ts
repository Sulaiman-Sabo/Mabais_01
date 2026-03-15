import { Injectable, NotFoundException } from "@nestjs/common";
import { InMemoryRepository } from "../../database/in-memory.repository";
import { UpsertEventDto } from "./dto/upsert-event.dto";

@Injectable()
export class EventsService {
  constructor(private readonly repository: InMemoryRepository) {}

  list() {
    return this.repository.getEvents();
  }

  create(payload: UpsertEventDto) {
    return this.repository.createEvent(payload);
  }

  update(id: string, payload: Partial<UpsertEventDto>) {
    const updated = this.repository.updateEvent(id, payload);
    if (!updated) {
      throw new NotFoundException("Event not found");
    }

    return updated;
  }

  remove(id: string) {
    const removed = this.repository.deleteEvent(id);
    if (!removed) {
      throw new NotFoundException("Event not found");
    }

    return { success: true };
  }
}
