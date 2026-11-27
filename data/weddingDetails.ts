import { WeddingDetails, BlessingNote } from "@/types";

export const WEDDING_DATA: WeddingDetails = {
  groom: {
    name: "Shankar",
    fullName: "Chi. Durga Shankar",
    title: "Groom",
    parents: "Smt. Yandarpu Subbalakshmi & Sri Harinarayana (Late)",
    education: "Software Professional",
    bio: "Kind-hearted, enthusiastic, and ready to embark on this beautiful life journey.",
  },
  bride: {
    name: "Valli",
    fullName: "Chi.La.Sow. Pushpavalli",
    title: "Bride",
    parents: "Sri Polavarapu Srirangarao & Smt. Subbalakshmi",
    grandparents: "Velpuru, Tanuku Mandal",
    education: "Creative & Gracious",
    bio: "Loving soul, radiant smile, and forever partner in life's sacred voyage.",
  },
  events: [
    {
      id: "muhurtham",
      name: "Sumuhurtham",
      tamilName: "శుభ ముహూర్తం",
      date: "2026-11-12T04:10:00",
      displayDate: "Friday 11th, November 2026 night (early hrs. of Saturday)",
      time: "4:10 AM",
      auspiciousDetails: "Tula Lagnam",
      description:
        "The sacred traditional Vedic wedding ceremony uniting Chi. Durga Shankar & Chi.La.Sow. Pushpavalli.",
      attire: "Traditional Wedding Attire",
      location: "J.K. CONVENTION, Velpuru",
    },
    {
      id: "dinner",
      name: "Dinner",
      tamilName: "విందు భోజనం",
      date: "2026-11-11T19:30:00",
      displayDate: "Friday, 11th November 2026",
      time: "7:30 PM onwards",
      auspiciousDetails: "Celebratory Wedding Dinner Feast",
      description: "Join us for an elaborate traditional celebratory wedding dinner.",
      attire: "Festive Ethnic Attire",
      location: "J.K. CONVENTION, Velpuru",
    },
  ],
  venue: {
    name: "J.K. CONVENTION",
    address: "Velpuru",
    city: "Velpuru, Tanuku Mandal",
    state: "Andhra Pradesh",
    landmark: "Velpuru, Tanuku Mandal, West Godavari",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=JK+Convention+Velpuru+Andhra+Pradesh",
    contactPhones: ["+91 9491598038"],
  },
  story: [
    {
      id: "1",
      title: "When Hearts Aligned",
      date: "2025",
      description:
        "A beautiful journey of mutual understanding, laughter, and shared family values.",
      category: "The Beginning",
    },
    {
      id: "2",
      title: "Families Unite",
      date: "2026",
      description:
        "With heartfelt blessings and joy, both families pledged this auspicious union.",
      category: "Blessings",
    },
    {
      id: "3",
      title: "The Auspicious Wedding Day",
      date: "November 2026",
      description:
        "Taking sacred vows around the holy fire in Tula Lagnam, stepping into eternity together.",
      category: "Vedic Union",
    },
  ],
  feastMenu: [
    {
      category: "Traditional Andhra Wedding Dinner",
      items: [
        "Pulihora & Bobbatlu",
        "Gutti Vankaya & Pappu",
        "Traditional Sweets & Payasam",
      ],
      description: "Served from 7:30 PM onwards on Friday, 11th November 2026 at J.K. CONVENTION, Velpuru.",
    },
  ],
};

export const INITIAL_BLESSINGS: BlessingNote[] = [
  {
    id: "b1",
    guestName: "Family Elders",
    relation: "Well-wishers",
    message:
      "May Lord Venkateswara shower you both with boundless peace, joy, longevity, and prosperous bliss. Hearty congratulations Durga Shankar and Pushpavalli!",
    timestamp: "Today",
    likes: 12,
  },
];
