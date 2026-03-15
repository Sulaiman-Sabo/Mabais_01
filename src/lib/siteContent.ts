import siteContentJson from "@/content/site-content.json";
import { SiteContent } from "@/types/content";

export const siteContent = siteContentJson as SiteContent;

export const PENDING_CONTENT = siteContent.pendingContent;

export const schoolProfile = {
  ...siteContent.schoolInformation,
  admissionsRequirements: siteContent.admissions.requirements,
  admissionsProcess: siteContent.admissions.applicationProcess,
  tuitionInfo: siteContent.admissions.tuitionInfo,
  scholarshipPolicy: siteContent.admissions.scholarshipPolicy,
  admissionsContact: siteContent.admissions.contactPerson,
  inquiryContact: siteContent.admissions.generalInquiry,
  mapUrl: siteContent.contact.mapUrl,
  youtubeUrl: siteContent.gallery.videoLinks[0] ?? ""
};

export const leadershipTeam = siteContent.leadershipTeam;

export const subjectsOffered = siteContent.academicPrograms.subjectsOffered;

export const specialPrograms = siteContent.academicPrograms.specialPrograms;

export const galleryMedia = siteContent.gallery;
