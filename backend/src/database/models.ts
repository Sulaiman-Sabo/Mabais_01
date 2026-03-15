export type SchoolInfo = {
  name: string;
  motto: string;
  yearEstablished: string;
  schoolType: string;
  address: string;
  phone: string;
  email: string;
  domain: string;
  history: string;
  mission: string;
  vision: string;
  coreValues: string[];
  mapUrl: string;
  socials: {
    facebook: string;
    instagram: string;
    linkedin: string;
    x: string;
  };
};

export type LeadershipMember = {
  id: string;
  name: string;
  position: string;
  photo: string;
  bio: string;
};

export type NewsArticle = {
  id: string;
  title: string;
  summary: string;
  body: string;
  category: string;
  date: string;
  published: boolean;
};

export type SchoolEvent = {
  id: string;
  title: string;
  date: string;
  location: string;
  notes: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  url: string;
  type: "image" | "video";
  altText: string;
};

export type AdmissionApplication = {
  id: string;
  studentName: string;
  guardianName: string;
  email: string;
  phone: string;
  gradeLevel: string;
  preferredStartTerm: string;
  notes: string;
  status: "submitted" | "reviewing" | "accepted" | "rejected";
  createdAt: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  subscribedAt: string;
  active: boolean;
};

export type AppDataStore = {
  schoolInfo: SchoolInfo;
  leadership: LeadershipMember[];
  programs: {
    departments: string[];
    subjects: string[];
    specialPrograms: string[];
  };
  facilities: string[];
  news: NewsArticle[];
  events: SchoolEvent[];
  gallery: GalleryItem[];
  admissions: AdmissionApplication[];
  subscribers: NewsletterSubscriber[];
};
