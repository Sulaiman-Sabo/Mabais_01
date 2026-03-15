import { Injectable, NotFoundException } from "@nestjs/common";
import { InMemoryRepository } from "../../database/in-memory.repository";
import { CreateGalleryItemDto } from "./dto/create-gallery-item.dto";

@Injectable()
export class GalleryService {
  constructor(private readonly repository: InMemoryRepository) {}

  list() {
    return this.repository.getGallery();
  }

  create(payload: CreateGalleryItemDto) {
    return this.repository.addGalleryItem(payload);
  }

  remove(id: string) {
    const removed = this.repository.deleteGalleryItem(id);
    if (!removed) {
      throw new NotFoundException("Gallery item not found");
    }

    return { success: true };
  }
}
