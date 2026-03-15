export type SocialLinks = {
  facebook: string;
  instagram: string;
  linkedin: string;
  x: string;
};

export type SchoolInformation = {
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
  socials: SocialLinks;
};

export type LeadershipMember = {
  name: string;
  position: string;
  photo: string;
  bio: string;
};

export type AcademicCalendarItem = {
  term: string;
  date: string;
  notes: string;
};

export type AcademicPrograms = {
  departments: string[];
  subjectsOffered: string[];
  specialPrograms: string[];
  calendar: AcademicCalendarItem[];
};

export type Facility = {
  name: string;
  description: string;
};

export type NewsArticle = {
  title: string;
  summary: string;
  date: string;
  category: string;
};

export type SchoolEvent = {
  title: string;
  date: string;
  location: string;
  notes: string;
};

export type GalleryContent = {
  logoPath: string;
  homeHeroImage: string;
  aboutImage: string;
  galleryPhotos: string[];
  eventPhotos: string[];
  videoLinks: string[];
};

export type AdmissionsContent = {
  requirements: string[];
  applicationProcess: string[];
  tuitionInfo: string;
  scholarshipPolicy: string;
  contactPerson: string;
  generalInquiry: string;
};

export type NewsletterConfig = {
  enabled: boolean;
  privacyNote: string;
};

export type NavConfigItem = {
  label: string;
  href: string;
};

export type SiteContent = {
  pendingContent: string;
  schoolInformation: SchoolInformation;
  leadershipTeam: LeadershipMember[];
  academicPrograms: AcademicPrograms;
  facilities: Facility[];
  newsArticles: NewsArticle[];
  events: SchoolEvent[];
  gallery: GalleryContent;
  admissions: AdmissionsContent;
  newsletter: NewsletterConfig;
  navigation: NavConfigItem[];
  contact: {
    mapUrl: string;
  };
};
