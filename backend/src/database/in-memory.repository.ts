import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";
import { AppDataStore, AdmissionApplication, GalleryItem, NewsletterSubscriber, NewsArticle, SchoolEvent, SchoolInfo } from "./models";
import { seedData } from "./seed-data";

@Injectable()
export class InMemoryRepository {
  private readonly store: AppDataStore = structuredClone(seedData);

  getSchoolInfo() {
    return this.store.schoolInfo;
  }

  updateSchoolInfo(payload: Partial<SchoolInfo>) {
    this.store.schoolInfo = { ...this.store.schoolInfo, ...payload };
    return this.store.schoolInfo;
  }

  getLeadership() {
    return this.store.leadership;
  }

  getPrograms() {
    return this.store.programs;
  }

  getFacilities() {
    return this.store.facilities;
  }

  getNews() {
    return this.store.news;
  }

  createNews(news: Omit<NewsArticle, "id">) {
    const entity: NewsArticle = { ...news, id: randomUUID() };
    this.store.news.unshift(entity);
    return entity;
  }

  updateNews(id: string, payload: Partial<NewsArticle>) {
    const index = this.store.news.findIndex((item) => item.id === id);
    if (index < 0) {
      return null;
    }

    this.store.news[index] = { ...this.store.news[index], ...payload, id };
    return this.store.news[index];
  }

  deleteNews(id: string) {
    const before = this.store.news.length;
    this.store.news = this.store.news.filter((item) => item.id !== id);
    return before !== this.store.news.length;
  }

  getEvents() {
    return this.store.events;
  }

  createEvent(event: Omit<SchoolEvent, "id">) {
    const entity: SchoolEvent = { ...event, id: randomUUID() };
    this.store.events.unshift(entity);
    return entity;
  }

  updateEvent(id: string, payload: Partial<SchoolEvent>) {
    const index = this.store.events.findIndex((item) => item.id === id);
    if (index < 0) {
      return null;
    }

    this.store.events[index] = { ...this.store.events[index], ...payload, id };
    return this.store.events[index];
  }

  deleteEvent(id: string) {
    const before = this.store.events.length;
    this.store.events = this.store.events.filter((item) => item.id !== id);
    return before !== this.store.events.length;
  }

  getGallery() {
    return this.store.gallery;
  }

  addGalleryItem(item: Omit<GalleryItem, "id">) {
    const entity: GalleryItem = { ...item, id: randomUUID() };
    this.store.gallery.unshift(entity);
    return entity;
  }

  deleteGalleryItem(id: string) {
    const before = this.store.gallery.length;
    this.store.gallery = this.store.gallery.filter((item) => item.id !== id);
    return before !== this.store.gallery.length;
  }

  createAdmission(application: Omit<AdmissionApplication, "id" | "status" | "createdAt">) {
    const entity: AdmissionApplication = {
      ...application,
      id: randomUUID(),
      status: "submitted",
      createdAt: new Date().toISOString()
    };
    this.store.admissions.unshift(entity);
    return entity;
  }

  getAdmissions() {
    return this.store.admissions;
  }

  updateAdmissionStatus(id: string, status: AdmissionApplication["status"]) {
    const index = this.store.admissions.findIndex((item) => item.id === id);
    if (index < 0) {
      return null;
    }

    this.store.admissions[index] = { ...this.store.admissions[index], status };
    return this.store.admissions[index];
  }

  addSubscriber(email: string) {
    const existing = this.store.subscribers.find((subscriber) => subscriber.email === email);
    if (existing) {
      existing.active = true;
      return existing;
    }

    const entity: NewsletterSubscriber = {
      id: randomUUID(),
      email,
      subscribedAt: new Date().toISOString(),
      active: true
    };
    this.store.subscribers.unshift(entity);
    return entity;
  }

  unsubscribe(email: string) {
    const existing = this.store.subscribers.find((subscriber) => subscriber.email === email);
    if (!existing) {
      return null;
    }

    existing.active = false;
    return existing;
  }

  getSubscribers() {
    return this.store.subscribers;
  }
}
