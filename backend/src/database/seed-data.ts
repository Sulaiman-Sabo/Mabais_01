import { AppDataStore } from "./models";

const PENDING = "Content will be provided by the school administration.";

export const seedData: AppDataStore = {
  schoolInfo: {
    name: "MABAIS ACADEMY",
    motto: "Knowledge for Better Future",
    yearEstablished: "2022",
    schoolType: PENDING,
    address: "Babura Local Government Jigawa State Nigeria",
    phone: "09052422081, 07063337087",
    email: "abbasaboyahay@gmail.com",
    domain: "mabais.org",
    history: PENDING,
    mission: PENDING,
    vision: PENDING,
    coreValues: [PENDING],
    mapUrl:
      "https://www.google.com/maps/search/babura+local+government,+shamakawa/@12.7698024,9.007077,16z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI2MDMxMS4wIKXMDSoASAFQAw%3D%3D",
    socials: {
      facebook: "",
      instagram: "",
      linkedin: "",
      x: ""
    }
  },
  leadership: [
    {
      id: "lead-1",
      name: "Sulaiman Sabo",
      position: "Founder, President",
      photo: "/media/founder-sulaiman-sabo.jpg",
      bio: "Born and raised in Babura, studied Cyber Security at Federal University of Technology, Babura Jigawa State Nigeria."
    }
  ],
  programs: {
    departments: [
      "Qur'anic Sciences & Islamic Studies",
      "Science & Technology",
      "Mentorship & Community Development"
    ],
    subjects: [PENDING],
    specialPrograms: ["Islamiyyah", "Primary & Secondary", "High Institution"]
  },
  facilities: [PENDING],
  news: [
    {
      id: "news-1",
      title: "School Resumption from Ramadan Holiday",
      summary: "Resuming from a 6 weeks holiday 2026 Ramadan",
      body: PENDING,
      category: "Holidays",
      date: "31st March, 2026",
      published: true
    }
  ],
  events: [
    {
      id: "event-1",
      title: "Inter-class Musabaqah",
      date: "Immediately after sallah",
      location: "School Compound",
      notes: "For Islamiyyah section"
    }
  ],
  gallery: [
    {
      id: "gallery-1",
      title: "School Gallery Item",
      url: "https://drive.google.com/file/d/1J55Wi0uw31xU431bAP9urA4EZTIfQMsh/view?usp=drive_link",
      type: "image",
      altText: "School activity"
    }
  ],
  admissions: [],
  subscribers: []
};
